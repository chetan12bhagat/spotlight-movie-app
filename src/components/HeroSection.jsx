import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlay, FaInfoCircle, FaChevronLeft, FaChevronRight, FaFire, FaPlus, FaCheck } from 'react-icons/fa';
import { IMAGE_BASE_URL_ORIGINAL } from '../api/tmdb';
import RatingBadge from './RatingBadge';
import { useWatchlist } from '../hooks/useWatchlist';

const HeroSection = ({ movies, onPlay }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const { addToWatchlist, isInWatchlist, removeFromWatchlist } = useWatchlist();

    useEffect(() => {
        if (movies.length > 0) {
            const interval = setInterval(() => {
                setCurrentIndex((prev) => (prev + 1) % movies.length);
            }, 8000); // Auto rotate every 8s
            return () => clearInterval(interval);
        }
    }, [movies]);

    if (!movies || movies.length === 0) return null;

    const movie = movies[currentIndex];

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev - 1 + movies.length) % movies.length);
    };

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % movies.length);
    };

    return (
        <div className="relative w-full h-[60vh] md:h-[80vh] rounded-[30px] overflow-hidden shadow-2xl mx-auto mt-24 md:mt-0">
            <AnimatePresence mode='wait'>
                <motion.div
                    key={movie.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0"
                >
                    <motion.img
                        src={`${IMAGE_BASE_URL_ORIGINAL}${movie.backdrop_path}`}
                        alt={movie.title}
                        className="w-full h-full object-cover"
                        initial={{ scale: 1 }}
                        animate={{ scale: 1.1 }}
                        transition={{ duration: 10, ease: "linear" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-white/80 dark:from-black/80 via-white/40 dark:via-black/40 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-100 dark:from-[#0f1014] via-transparent to-transparent" />
                </motion.div>
            </AnimatePresence>

            <div className="absolute bottom-12 md:bottom-16 left-6 md:left-16 max-w-2xl z-10 pr-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={`content-${movie.id}`}
                    transition={{ delay: 0.2, duration: 0.5 }}
                >
                    <div className="flex items-center gap-2 mb-4">
                        <span className="px-3 py-1 bg-red-500/20 text-red-500 text-xs font-bold rounded-full border border-red-500/30 flex items-center gap-1 backdrop-blur-sm">
                            <FaFire /> TRENDING
                        </span>
                        <span className="px-3 py-1 bg-white/10 text-white text-xs font-medium rounded-full backdrop-blur-sm border border-white/10">
                            {movie.release_date?.split('-')[0]}
                        </span>
                        <span className="px-3 py-1 bg-white/10 text-white text-xs font-medium rounded-full backdrop-blur-sm border border-white/10">
                            {movie.release_date?.split('-')[0]}
                        </span>
                        <RatingBadge rating={movie.vote_average} />
                    </div>

                    <h1 className="text-3xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
                        {movie.title}
                    </h1>

                    <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base mb-8 line-clamp-3 max-w-xl">
                        {movie.overview}
                    </p>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => onPlay(movie)}
                            className="px-6 md:px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(37,99,235,0.5)] hover:shadow-[0_0_30px_rgba(37,99,235,0.7)]"
                        >
                            <FaPlay /> Watch Now
                        </button>
                        <button
                            onClick={() => {
                                if (isInWatchlist(movie.id)) {
                                    removeFromWatchlist(movie.id);
                                } else {
                                    addToWatchlist(movie);
                                }
                            }}
                            className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-semibold flex items-center gap-2 backdrop-blur-md border border-white/10 transition-all"
                        >
                            {isInWatchlist(movie.id) ? (
                                <>
                                    <FaCheck className="text-green-400" /> Added
                                </>
                            ) : (
                                <>
                                    <FaPlus /> Watchlist
                                </>
                            )}
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Navigation Arrows */}
            <div className="absolute bottom-12 md:bottom-16 right-6 md:right-16 flex gap-4 z-20">
                <button
                    onClick={handlePrev}
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full glass flex items-center justify-center text-gray-900 dark:text-white hover:bg-black/5 dark:hover:bg-white/20 transition-all"
                >
                    <FaChevronLeft />
                </button>
                <button
                    onClick={handleNext}
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full glass flex items-center justify-center text-gray-900 dark:text-white hover:bg-black/5 dark:hover:bg-white/20 transition-all"
                >
                    <FaChevronRight />
                </button>
            </div>
        </div>
    );
};

export default HeroSection;
