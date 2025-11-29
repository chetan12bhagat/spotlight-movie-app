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
            <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-md overflow-hidden border-2 border-transparent group-hover:border-white group-hover:scale-105 transition-all duration-300 shadow-lg">
                <img
                    src={profile.avatar}
                    alt={profile.name}
                    className="w-full h-full object-cover bg-gray-800"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
            </div>
            <span className="text-gray-400 group-hover:text-white text-lg font-medium transition-colors">{profile.name}</span>
        </div>
    );
};

export default ProfileCard;
