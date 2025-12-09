import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useProfiles } from '../hooks/useProfiles';
import AvatarPicker from '../components/AvatarPicker';
import GenreSelector from '../components/GenreSelector';
import { FaArrowLeft } from 'react-icons/fa';

const EditProfile = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { profiles, updateProfile } = useProfiles();

    const [name, setName] = useState('');
    const [avatar, setAvatar] = useState('');
    const [genres, setGenres] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const profile = profiles.find(p => p.id === id);
        if (profile) {
            setName(profile.name);
            setAvatar(profile.avatar);
            setGenres(profile.genres || []);
            setLoading(false);
        } else {
            navigate('/profiles');
        }
    }, [id, profiles, navigate]);

    const handleGenreToggle = (genreId) => {
        setGenres(prev =>
            prev.includes(genreId)
                ? prev.filter(id => id !== genreId)
                : [...prev, genreId]
        );
    };

    const handleSave = () => {
        if (!name.trim()) {
            setError('Please enter a name');
            return;
        }
        updateProfile(id, { name, avatar, genres });
        navigate('/manage-profiles');
    };

    if (loading) return null;

    return (
        <div className="min-h-screen bg-[#141414] text-white p-8 font-sans flex items-center justify-center">
            <div className="max-w-4xl w-full">
                <button
                    onClick={() => navigate('/manage-profiles')}
                    className="mb-8 flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                    <FaArrowLeft /> Back to Manage Profiles
                </button>

                <h1 className="text-4xl font-bold mb-2">Edit Profile</h1>
                <p className="text-gray-400 mb-8">Update profile details and preferences.</p>

                <div className="flex flex-col md:flex-row gap-12">
                    {/* Left: Avatar & Name */}
                    <div className="flex-1 space-y-8">
                        <div className="flex items-center gap-6">
                            <img src={avatar} alt="Selected Avatar" className="w-32 h-32 rounded-md object-cover bg-gray-800 shadow-lg" />
                            <div className="flex-1">
                                <input
                                    type="text"
                                    placeholder="Name"
                                    value={name}
                                    onChange={(e) => { setName(e.target.value); setError(''); }}
                                    className="w-full bg-[#333] text-white px-4 py-3 rounded-md border border-transparent focus:border-blue-500 focus:bg-[#444] outline-none transition-all placeholder-gray-500 text-lg"
                                />
                                {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                            </div>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold mb-4">Choose Avatar</h3>
                            <AvatarPicker selectedAvatar={avatar} onSelect={setAvatar} />
                        </div>
                    </div>

                    {/* Right: Genres */}
                    <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-4">Favorite Genres</h3>
                        <p className="text-gray-400 text-sm mb-6">Select genres to get better recommendations.</p>
                        <GenreSelector selectedGenres={genres} onToggle={handleGenreToggle} />
                    </div>
                </div>

                <div className="mt-12 flex gap-4 border-t border-gray-800 pt-8">
                    <button
                        onClick={handleSave}
                        className="px-8 py-3 bg-white text-black font-bold text-lg hover:bg-red-600 hover:text-white transition-colors"
                    >
                        Save Changes
                    </button>
                    <button
                        onClick={() => navigate('/manage-profiles')}
                        className="px-8 py-3 border border-gray-500 text-gray-400 font-bold text-lg hover:border-white hover:text-white transition-colors"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditProfile;
