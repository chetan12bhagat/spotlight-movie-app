import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfiles } from '../hooks/useProfiles';
import ProfileCard from '../components/ProfileCard';
import { FaPlay } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Profiles = () => {
    const { profiles, switchProfile, activeProfile } = useProfiles();
    const navigate = useNavigate();

    const handleProfileClick = (profile) => {
        switchProfile(profile.id);
        navigate('/');
    };

    const handleAddProfile = () => {
        navigate('/add-profile');
    };

    return (
        <div className="min-h-screen bg-[#141414] flex flex-col items-center justify-center p-8 font-sans">
            {/* Logo */}
            <div className="absolute top-8 left-8 md:left-16 flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center shadow-lg">
                    <FaPlay className="text-white text-xs ml-0.5" />
                </div>
                <span className="text-white font-bold text-2xl tracking-wide">Spotlight</span>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center"
            >
                <h1 className="text-3xl md:text-5xl font-medium text-white mb-12">Who's watching?</h1>

                <div className="flex flex-wrap justify-center gap-8 md:gap-12">
                    {profiles.map((profile) => (
                        <ProfileCard
                            key={profile.id}
                            profile={profile}
                            onClick={handleProfileClick}
                        />
                    ))}
                    <ProfileCard isAddButton onClick={handleAddProfile} />
                </div>

                <button
                    onClick={() => navigate('/manage-profiles')}
                    className="mt-16 px-8 py-2 border border-gray-500 text-gray-500 hover:text-white hover:border-white transition-all uppercase tracking-widest text-sm font-medium"
                >
                    Manage Profiles
                </button>
            </motion.div>
        </div>
    );
};

export default Profiles;
