import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { searchMovies, IMAGE_BASE_URL } from '../api/tmdb';
import { FaPlay, FaPlus, FaCheck } from 'react-icons/fa';
import TrailerModal from '../components/TrailerModal';
import RatingBadge from '../components/RatingBadge';
import { useWatchlist } from '../hooks/useWatchlist';

const SearchResults = () => {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q');
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedMovie, setSelectedMovie] = useState(null);
    const navigate = useNavigate();
    const { addToWatchlist, isInWatchlist, removeFromWatchlist } = useWatchlist();

    useEffect(() => {
        const fetchResults = async () => {
            if (query) {
                setLoading(true);
                try {
                    const results = await searchMovies(query);
                    setMovies(results);
                } catch (error) {
                    console.error(error);
                } finally {
                    setLoading(false);
                }
            }
        };
        fetchResults();
    }, [query]);

    return (
        <div className="min-h-screen bg-[#0f1014] text-white font-sans">
            <Sidebar />
            <Navbar />

            <div className="pl-0 md:pl-28 pr-6 pt-24 pb-10 max-w-[1920px] mx-auto">
                <h2 className="text-3xl font-bold mb-8 px-4">Search Results for "{query}"</h2>

                {loading ? (
                    <div className="flex justify-center h-64 items-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                    </div>
                ) : movies.length === 0 ? (
                    <div className="px-4 text-gray-400">No results found.</div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 px-4">
                        {movies.map((movie) => (
                            <div
                                key={movie.id}
                                className="relative group rounded-2xl overflow-hidden aspect-[2/3] cursor-pointer"
                                onClick={() => navigate(`/movie/${movie.id}`)}
                            >
                                {movie.poster_path ? (
                                    <img
                                        src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                                        alt={movie.title}
                                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gray-800 flex items-center justify-center text-gray-500">
                                        No Image
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-4">
                                    <button
                                        onClick={(e) => { e.stopPropagation(); navigate(`/movie/${movie.id}`); }}
                                        className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg transform scale-50 group-hover:scale-100 transition-transform"
                                    >
                                        <FaPlay className="ml-1" />
                                    </button>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            if (isInWatchlist(movie.id)) {
                                                removeFromWatchlist(movie.id);
                                            } else {
                                                addToWatchlist(movie);
                                            }
                                        }}
                                        className="px-4 py-2 bg-white/20 rounded-lg text-sm font-medium hover:bg-white/30 transition-colors flex items-center gap-2 backdrop-blur-sm"
                                    >
                                        {isInWatchlist(movie.id) ? <><FaCheck className="text-green-400" /> Added</> : <><FaPlus /> Watchlist</>}
                                    </button>
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent">
                                    <h3 className="text-white font-semibold truncate">{movie.title}</h3>
                                    <div className="flex items-center gap-2 mt-1">
                                        <p className="text-xs text-gray-400">{movie.release_date?.split('-')[0]}</p>
                                        <RatingBadge rating={movie.vote_average} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {selectedMovie && (
                <TrailerModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
            )}
        </div>
    );
};

export default SearchResults;
