import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaHome, FaBookmark, FaCog, FaCompass } from 'react-icons/fa';

const Sidebar = () => {
    const navItems = [
        { icon: FaHome, path: '/', label: 'Home' },
        { icon: FaCompass, path: '/browse', label: 'Browse' },
        { icon: FaBookmark, path: '/watchlist', label: 'Watchlist' },
        { icon: FaCog, path: '/settings', label: 'Settings' },
    ];

    return (
        <div className="fixed left-6 top-1/2 transform -translate-y-1/2 z-40 hidden md:flex flex-col gap-8 glass px-4 py-8 rounded-[30px]">
            {navItems.map((item) => (
                <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                        `text-2xl p-2 rounded-xl transition-all duration-300 ${isActive
                            ? 'text-blue-500 bg-black/10 dark:bg-white/10 shadow-[0_0_15px_rgba(59,130,246,0.3)]'
                            : 'text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5'
                        }`
                    }
                    title={item.label}
                >
                    <item.icon />
                </NavLink>
            ))}
        </div>
    );
};

export default Sidebar;
