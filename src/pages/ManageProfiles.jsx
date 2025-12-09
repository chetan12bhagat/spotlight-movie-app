import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfiles } from '../hooks/useProfiles';
import { FaArrowLeft, FaTrash, FaEdit } from 'react-icons/fa';

const ManageProfiles = () => {
    const { profiles, deleteProfile } = useProfiles();
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[#141414] text-white p-8 font-sans flex flex-col items-center justify-center">
            <h1 className="text-3xl md:text-5xl font-medium text-white mb-12">Manage Profiles</h1>

            <div className="flex flex-wrap justify-center gap-8 md:gap-12 mb-16">
                {profiles.map((profile) => (
                    <div key={profile.id} className="relative group flex flex-col items-center gap-4">
                        <div className="relative w-32 h-32 md:w-40 md:h-40">
                            <img
                                src={profile.avatar}
                                alt={profile.name}
                                className="w-full h-full object-cover rounded-md opacity-50 group-hover:opacity-100 transition-opacity"
                            />
                            <div
                                className="absolute inset-0 flex items-center justify-center cursor-pointer"
                                onClick={() => navigate(`/edit-profile/${profile.id}`)}
                            >
                                <div className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                                    <FaEdit className="text-white" />
                                </div>
                            </div>
                            <button
                                onClick={() => deleteProfile(profile.id)}
                                className="absolute -top-2 -right-2 w-8 h-8 bg-red-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform z-10"
                                title="Delete Profile"
                            >
                                <FaTrash className="text-white text-xs" />
                            </button>
                        </div>
                        <span className="text-gray-400 text-lg font-medium">{profile.name}</span>
                    </div>
                ))}
            </div>

            <button
                onClick={() => navigate('/profiles')}
                className="px-8 py-2 bg-white text-black font-bold text-lg hover:bg-red-600 hover:text-white transition-colors"
            >
                Done
            </button>
        </div>
    );
};

export default ManageProfiles;
