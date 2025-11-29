import React from 'react';
import clsx from 'clsx';
import { FaCheck } from 'react-icons/fa';

const AVATARS = [
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Mark",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Sofia",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Jake",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Luna",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Oliver",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Bella",
    "https://api.dicebear.com/7.x/bottts/svg?seed=Spotlight",
    "https://api.dicebear.com/7.x/bottts/svg?seed=Movie",
    "https://api.dicebear.com/7.x/bottts/svg?seed=Cinema",
    "https://api.dicebear.com/7.x/bottts/svg?seed=Popcorn"
];

const AvatarPicker = ({ selectedAvatar, onSelect }) => {
    return (
        <div className="grid grid-cols-4 md:grid-cols-6 gap-4">
            {AVATARS.map((avatar, index) => (
                <div
                    key={index}
                    onClick={() => onSelect(avatar)}
                    className={clsx(
                        "relative cursor-pointer rounded-full overflow-hidden border-4 transition-all duration-200 aspect-square",
                        selectedAvatar === avatar
                            ? "border-blue-500 scale-110 shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                            : "border-transparent hover:border-gray-500 hover:scale-105"
                    )}
                >
                    <img src={avatar} alt={`Avatar ${index + 1}`} className="w-full h-full object-cover bg-gray-800" />
                    {selectedAvatar === avatar && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                            <FaCheck className="text-white text-xl" />
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

export default AvatarPicker;
