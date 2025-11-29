import React from 'react';
import { IMAGE_BASE_URL } from '../api/tmdb';
import { FaPlay } from 'react-icons/fa';

const ContinueWatching = ({ movies }) => {
    // Mock progress data since we don't have real progress tracking backend
    const getProgress = (id) => {
        // Deterministic random based on ID
        return (id % 60) + 20;
    };

    if (!movies || movies.length === 0) return null;

    return (
        <div className="mt-8">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Continue Watching</h3>
            <div className="flex flex-col gap-6">
                {movies.slice(0, 2).map((movie) => {
                    const progress = getProgress(movie.id);
                    return (
                        <div key={movie.id} className="relative group cursor-pointer">
                            <div className="relative w-full h-36 rounded-2xl overflow-hidden">
                                <img
                                    src={`${IMAGE_BASE_URL}${movie.backdrop_path}`}
                                    alt={movie.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                                    <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform scale-50 group-hover:scale-100 border border-white/30">
                                        <FaPlay className="text-white ml-1" />
                                    </div>
                                </div>
                                {/* Progress Bar */}
                                <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gray-700/50">
                                    <div
                                        className="h-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)] rounded-r-full"
                                        style={{ width: `${progress}%` }}
                                    />
                                </div>
                            </div>
                            <div className="mt-3 flex justify-between items-center px-1">
                                <h4 className="text-sm font-medium text-gray-900 dark:text-white truncate max-w-[70%]">{movie.title}</h4>
                                <span className="text-xs text-gray-500 dark:text-gray-400">{progress}% Left</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ContinueWatching;
