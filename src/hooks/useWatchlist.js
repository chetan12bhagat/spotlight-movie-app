import { useProfiles } from './useProfiles';

export const useWatchlist = () => {
    const { activeProfile, addToWatchlist, removeFromWatchlist, isInWatchlist } = useProfiles();

    return {
        watchlist: activeProfile ? activeProfile.watchlist : [],
        addToWatchlist,
        removeFromWatchlist,
        isInWatchlist
    };
};
