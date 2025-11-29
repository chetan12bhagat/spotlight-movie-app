import React, { useEffect, useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { fetchMovieVideos } from '../api/tmdb';

const TrailerModal = ({ movie, onClose }) => {
    const [videoKey, setVideoKey] = useState(null);

    useEffect(() => {
        const getTrailer = async () => {
            if (movie) {
                try {
                    const videos = await fetchMovieVideos(movie.id);
                    const trailer = videos.find(v => v.type === 'Trailer' && v.site === 'YouTube');
                    if (trailer) {
                        setVideoKey(trailer.key);
                    } else if (videos.length > 0) {
                        setVideoKey(videos[0].key); // Fallback to any video
                    }
                } catch (e) {
                    console.error("Failed to fetch trailer", e);
                }
            }
        };
        getTrailer();
    }, [movie]);

    if (!movie) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/90 backdrop-blur-md"
                onClick={onClose}
            />
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl z-10 border border-white/10"
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-20 w-10 h-10 bg-black/50 hover:bg-red-600 rounded-full flex items-center justify-center text-white transition-colors"
                >
                    <FaTimes />
                </button>

                {videoKey ? (
                    <iframe
                        width="100%"
                        height="100%"
                        src={`https://www.youtube.com/embed/${videoKey}?autoplay=1`}
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-white">
                        <p className="text-xl">No trailer available for this title.</p>
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default TrailerModal;
