import React from 'react';
import { FaPlus } from 'react-icons/fa';

const ProfileCard = ({ profile, onClick, isAddButton }) => {
    if (isAddButton) {
        return (
            <div
                onClick={onClick}
                className="group flex flex-col items-center gap-4 cursor-pointer"
            >
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-2 border-gray-600 flex items-center justify-center bg-transparent group-hover:bg-white/10 group-hover:border-white transition-all duration-300">
                    <FaPlus className="text-4xl text-gray-500 group-hover:text-white transition-colors" />
                </div>
                <span className="text-gray-500 group-hover:text-white text-lg font-medium transition-colors">Add Profile</span>
            </div>
        );
    }

    return (
        <div
            onClick={() => onClick(profile)}
            className="group flex flex-col items-center gap-4 cursor-pointer"
        >
            <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-md overflow-hidden border-2 border-transparent group-hover:border-white/50 group-hover:scale-105 transition-all duration-300 shadow-lg group-hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                <img
                    src={profile.avatar}
                    alt={profile.name}
                    className="w-full h-full object-cover bg-gray-800"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-300" />

                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
            </div>
            <span className="text-gray-400 group-hover:text-white text-lg font-medium transition-colors duration-300 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">{profile.name}</span>
        </div>
    );
};

export default ProfileCard;
