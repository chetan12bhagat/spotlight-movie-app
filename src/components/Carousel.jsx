import React, { useRef } from 'react';
import { IMAGE_BASE_URL } from '../api/tmdb';
import { FaPlay, FaPlus, FaCheck, FaInfoCircle } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useWatchlist } from '../hooks/useWatchlist';
import RatingBadge from './RatingBadge';
import { useNavigate } from 'react-router-dom';

const Carousel = ({ title, movies, onPlay }) => {
    const scrollRef = useRef(null);
    const { addToWatchlist, isInWatchlist, removeFromWatchlist } = useWatchlist();
    const navigate = useNavigate();

    if (!movies || movies.length === 0) return null;

    return (
        <div className="mt-12 mb-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 px-4 md:px-0">{title}</h3>
            <div
                ref={scrollRef}
                className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide px-4 md:px-0 snap-x"
                style={{ scrollBehavior: 'smooth' }}
            >
                {movies.map((movie) => (
                    <motion.div
                        key={movie.id}
                        className="relative min-w-[180px] md:min-w-[220px] h-[280px] md:h-[330px] rounded-[24px] overflow-hidden group cursor-pointer snap-start shadow-lg"
                        whileHover={{ y: -10, scale: 1.02 }}
                        transition={{ duration: 0.3 }}
                        onClick={() => navigate(`/movie/${movie.id}`)}
                    >
                        <img
                            src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                            alt={movie.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-white/90 dark:from-black/90 via-white/40 dark:via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                            <h4 className="text-gray-900 dark:text-white font-bold mb-1 line-clamp-2 leading-tight">{movie.title}</h4>
                            <div className="flex items-center gap-2 mb-3">
                                <span className="text-xs text-gray-600 dark:text-gray-300">{movie.release_date?.split('-')[0]}</span>
                                <RatingBadge rating={movie.vote_average} />
                            </div>

                            <div className="flex gap-2">
                                <button
                                    onClick={(e) => { e.stopPropagation(); navigate(`/movie/${movie.id}`); }}
                                    className="flex-1 py-2 bg-blue-600 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-1 hover:bg-blue-700 transition-colors shadow-lg"
                                >
                                    <FaInfoCircle className="text-[10px]" /> DETAILS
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
                                    className="w-8 h-8 glass rounded-xl flex items-center justify-center text-gray-900 dark:text-white hover:bg-black/10 dark:hover:bg-white/20 transition-colors"
                                >
                                    {isInWatchlist(movie.id) ? <FaCheck className="text-green-500 dark:text-green-400 text-xs" /> : <FaPlus className="text-xs" />}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Carousel;
