import { useState, useEffect } from 'react';
import { fetchTrending, fetchMovies, fetchUpcoming, fetchGenres } from '../api/tmdb';

export const useMovies = () => {
    const [trending, setTrending] = useState([]);
    const [popular, setPopular] = useState([]);
    const [upcoming, setUpcoming] = useState([]);
    const [genres, setGenres] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                const [trendingData, popularData, upcomingData, genresData] = await Promise.all([
                    fetchTrending(),
                    fetchMovies('popular'),
                    fetchUpcoming(),
                    fetchGenres()
                ]);
                setTrending(trendingData);
                setPopular(popularData);
                setUpcoming(upcomingData);
                setGenres(genresData);
            } catch (error) {
                console.error("Failed to fetch movies", error);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    return { trending, popular, upcoming, genres, loading };
};
