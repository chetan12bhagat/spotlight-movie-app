import React, { useState } from 'react';
import { FaSearch, FaBell, FaUserCircle, FaPlay, FaSun, FaMoon, FaCaretDown } from 'react-icons/fa';
import { useNavigate, Link } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';
import { useProfiles } from '../hooks/useProfiles';

const Navbar = () => {
    const [query, setQuery] = useState('');
    const navigate = useNavigate();
    const { theme, toggleTheme } = useTheme();
    const { activeProfile, profiles, switchProfile } = useProfiles();
    const [showProfileMenu, setShowProfileMenu] = useState(false);

    const handleSearch = (e) => {
        e.preventDefault();
        if (query.trim()) {
            navigate(`/search?q=${encodeURIComponent(query)}`);
        }
    };

    const categories = ['Movies', 'TV Series', 'Animation', 'Mystery', 'More'];

    return (
        <div className="fixed top-6 left-4 md:left-32 right-6 z-40 flex items-center justify-between glass px-6 py-3 rounded-[24px] transition-all duration-300">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 mr-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center shadow-lg">
                    <FaPlay className="text-white text-xs ml-0.5" />
                </div>
                <span className="text-gray-900 dark:text-white font-bold text-lg tracking-wide hidden xl:block">Spotlight</span>
            </Link>

            {/* Search */}
            <form onSubmit={handleSearch} className="flex items-center bg-black/5 dark:bg-white/5 rounded-full px-4 py-2 w-32 md:w-64 border border-black/10 dark:border-white/10 focus-within:border-blue-500/50 transition-colors">
                <FaSearch className="text-gray-500 dark:text-gray-400 mr-3" />
                <input
                    type="text"
                    placeholder="Search..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="bg-transparent border-none outline-none text-gray-900 dark:text-white placeholder-gray-500 w-full text-sm"
                />
            </form>

            {/* Categories */}
            <div className="hidden lg:flex items-center gap-6 xl:gap-8">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        className="text-gray-400 hover:text-white text-sm font-medium transition-colors"
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Profile & Actions */}
            <div className="flex items-center gap-4">
                <button
                    onClick={toggleTheme}
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-black/5 dark:bg-white/10 hover:scale-110 transition-all duration-300 ease-in-out text-gray-700 dark:text-yellow-400"
                >
                    {theme === 'dark' ? <FaSun className="text-lg rotate-0 transition-transform" /> : <FaMoon className="text-lg text-gray-600 -rotate-12 transition-transform" />}
                </button>

                <button className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors relative">
                    <FaBell className="text-xl" />
                    <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                <div className="relative">
                    <div
                        className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={() => setShowProfileMenu(!showProfileMenu)}
                    >
                        <img
                            src={activeProfile?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"}
                            alt="Profile"
                            className="w-8 h-8 rounded-md object-cover"
                        />
                        <FaCaretDown className="text-gray-500 dark:text-gray-400 text-xs" />
                    </div>

                    {showProfileMenu && (
                        <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-[#141414] rounded-md shadow-xl border border-gray-200 dark:border-gray-800 overflow-hidden z-50">
                            <div className="p-2 border-b border-gray-200 dark:border-gray-800">
                                {profiles.filter(p => p.id !== activeProfile?.id).map(profile => (
                                    <div
                                        key={profile.id}
                                        className="flex items-center gap-3 p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-md cursor-pointer"
                                        onClick={() => {
                                            switchProfile(profile.id);
                                            setShowProfileMenu(false);
                                        }}
                                    >
                                        <img src={profile.avatar} alt={profile.name} className="w-6 h-6 rounded-md object-cover" />
                                        <span className="text-sm text-gray-700 dark:text-gray-300">{profile.name}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="p-2">
                                <button
                                    onClick={() => {
                                        navigate('/profiles');
                                        setShowProfileMenu(false);
                                    }}
                                    className="w-full text-left p-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10 rounded-md"
                                >
                                    Manage Profiles
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Navbar;
