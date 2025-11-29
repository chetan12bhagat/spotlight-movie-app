import React, { createContext, useState, useEffect, useCallback, useContext } from 'react';

const ProfileContext = createContext();

const STORAGE_KEY = 'spotlight_profiles';
const ACTIVE_PROFILE_KEY = 'spotlight_active_profile_id';

export const ProfileProvider = ({ children }) => {
    const [profiles, setProfiles] = useState(() => {
        if (typeof window !== 'undefined') {
            const stored = localStorage.getItem(STORAGE_KEY);
            return stored ? JSON.parse(stored) : [];
        }
        return [];
    });

    const [activeProfileId, setActiveProfileId] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem(ACTIVE_PROFILE_KEY) || null;
        }
        return null;
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
    }, [profiles]);

    useEffect(() => {
        if (activeProfileId) {
            localStorage.setItem(ACTIVE_PROFILE_KEY, activeProfileId);
        } else {
            localStorage.removeItem(ACTIVE_PROFILE_KEY);
        }
    }, [activeProfileId]);

    const activeProfile = profiles.find(p => p.id === activeProfileId) || null;

    const addProfile = (profileData) => {
        const newProfile = {
            id: Date.now().toString(),
            watchlist: [],
            continueWatching: [],
            ...profileData,
        };
        setProfiles(prev => [...prev, newProfile]);
        // Auto select if it's the first one
        if (profiles.length === 0) {
            setActiveProfileId(newProfile.id);
        }
    };

    const updateProfile = useCallback((id, updates) => {
        setProfiles(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
    }, []);

    const deleteProfile = (id) => {
        setProfiles(prev => prev.filter(p => p.id !== id));
        if (activeProfileId === id) {
            setActiveProfileId(null);
        }
    };

    const switchProfile = (id) => {
        setActiveProfileId(id);
    };

    // Watchlist helpers for active profile
    const addToWatchlist = useCallback((movie) => {
        if (!activeProfile) return;
        if (activeProfile.watchlist.some(m => m.id === movie.id)) return;

        const updatedWatchlist = [...activeProfile.watchlist, movie];
        updateProfile(activeProfile.id, { watchlist: updatedWatchlist });
    }, [activeProfile, updateProfile]);

    const removeFromWatchlist = useCallback((movieId) => {
        if (!activeProfile) return;
        const updatedWatchlist = activeProfile.watchlist.filter(m => m.id !== movieId);
        updateProfile(activeProfile.id, { watchlist: updatedWatchlist });
    }, [activeProfile, updateProfile]);

    const isInWatchlist = useCallback((movieId) => {
        if (!activeProfile) return false;
        return activeProfile.watchlist.some(m => m.id === movieId);
    }, [activeProfile]);

    return (
        <ProfileContext.Provider value={{
            profiles,
            activeProfile,
            addProfile,
            updateProfile,
            deleteProfile,
            switchProfile,
            addToWatchlist,
            removeFromWatchlist,
            isInWatchlist
        }}>
            {children}
        </ProfileContext.Provider>
    );
};

export const useProfiles = () => {
    const context = useContext(ProfileContext);
    if (!context) {
        throw new Error('useProfiles must be used within a ProfileProvider');
    }
    return context;
};
