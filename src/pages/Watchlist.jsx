import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { useWatchlist } from '../hooks/useWatchlist';
import { IMAGE_BASE_URL } from '../api/tmdb';
import { FaPlay, FaTrash, FaInfoCircle } from 'react-icons/fa';
import TrailerModal from '../components/TrailerModal';
import { useNavigate } from 'react-router-dom';
import RatingBadge from '../components/RatingBadge';

const Watchlist = () => {
    const { watchlist, removeFromWatchlist } = useWatchlist();
    const [selectedMovie, setSelectedMovie] = useState(null);
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[#0f1014] text-white font-sans">
            <Sidebar />
            <Navbar />

            <div className="pl-0 md:pl-28 pr-6 pt-24 pb-10 max-w-[1920px] mx-auto">
                <h2 className="text-3xl font-bold mb-8 px-4">My Watchlist</h2>

                {watchlist.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                        <p className="text-xl">Your watchlist is empty</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 px-4">
                        {watchlist.map((movie) => (
                            <div
                                key={movie.id}
                                className="relative group rounded-2xl overflow-hidden aspect-[2/3] cursor-pointer"
                                onClick={() => navigate(`/movie/${movie.id}`)}
                            >
                                <img
                                    src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                                    alt={movie.title}
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-4">
                                    <button
                                        onClick={(e) => { e.stopPropagation(); navigate(`/movie/${movie.id}`); }}
                                        className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-colors"
                                    >
                                        <FaInfoCircle className="ml-1" />
                                    </button>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); removeFromWatchlist(movie.id); }}
                                        className="px-4 py-2 bg-red-500/80 rounded-lg text-sm font-medium hover:bg-red-600 transition-colors flex items-center gap-2"
                                    >
                                        <FaTrash /> Remove
                                    </button>
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent">
                                    <h3 className="text-white font-semibold truncate">{movie.title}</h3>
                                    <div className="flex items-center gap-2 mt-1">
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

export default Watchlist;
