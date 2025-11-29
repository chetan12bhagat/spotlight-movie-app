import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchMovieDetails, fetchMovieCredits, fetchSimilarMovies, IMAGE_BASE_URL, IMAGE_BASE_URL_ORIGINAL } from '../api/tmdb';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Carousel from '../components/Carousel';
import TrailerModal from '../components/TrailerModal';
import RatingBadge from '../components/RatingBadge';
import { useWatchlist } from '../hooks/useWatchlist';
import { FaPlay, FaPlus, FaCheck, FaArrowLeft } from 'react-icons/fa';
import { motion } from 'framer-motion';

const MovieDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [movie, setMovie] = useState(null);
    const [credits, setCredits] = useState(null);
    const [similar, setSimilar] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showTrailer, setShowTrailer] = useState(false);
    const { addToWatchlist, isInWatchlist, removeFromWatchlist } = useWatchlist();

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            try {
                const [movieData, creditsData, similarData] = await Promise.all([
                    fetchMovieDetails(id),
                    fetchMovieCredits(id),
                    fetchSimilarMovies(id)
                ]);
                setMovie(movieData);
                setCredits(creditsData);
                setSimilar(similarData);
            } catch (error) {
                console.error("Failed to fetch movie details", error);
            } finally {
                setLoading(false);
            }
        };

        loadData();
        window.scrollTo(0, 0);
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0f1014] flex items-center justify-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    if (!movie) return null;

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-[#0f1014] text-gray-900 dark:text-white font-sans transition-colors duration-500">
            <Sidebar />
            <Navbar />

            <div className="pl-0 md:pl-28 pr-6 pt-24 pb-10 max-w-[1920px] mx-auto">
                {/* Back Button */}
                <button
                    onClick={() => navigate(-1)}
                    className="mb-6 flex items-center gap-2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
                >
                    <FaArrowLeft /> Back
                </button>

                {/* Main Content */}
                <div className="relative rounded-[30px] overflow-hidden shadow-2xl bg-white dark:bg-[#1a1c23] transition-colors duration-500">
                    {/* Backdrop */}
                    <div className="absolute inset-0 h-[50vh] md:h-[60vh]">
                        <img
                            src={`${IMAGE_BASE_URL_ORIGINAL}${movie.backdrop_path}`}
                            alt={movie.title}
                            className="w-full h-full object-cover opacity-20 dark:opacity-40"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/60 dark:from-[#1a1c23] dark:via-[#1a1c23]/60 to-transparent" />
                        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/40 dark:from-[#1a1c23] dark:via-[#1a1c23]/40 to-transparent" />
                    </div>

                    <div className="relative z-10 p-6 md:p-12 flex flex-col md:flex-row gap-8 md:gap-12 mt-20 md:mt-32">
                        {/* Poster */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex-shrink-0 w-48 md:w-80 rounded-2xl overflow-hidden shadow-2xl border border-white/10"
                        >
                            <img
                                src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                                alt={movie.title}
                                className="w-full h-full object-cover"
                            />
                        </motion.div>

                        {/* Details */}
                        <div className="flex-1">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                            >
                                <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight text-gray-900 dark:text-white">{movie.title}</h1>

                                <div className="flex flex-wrap items-center gap-4 mb-6 text-sm md:text-base">
                                    <RatingBadge rating={movie.vote_average} className="text-sm px-4 py-1.5" />
                                    <span className="text-gray-600 dark:text-gray-300">{movie.release_date?.split('-')[0]}</span>
                                    <span className="text-gray-600 dark:text-gray-300">•</span>
                                    <span className="text-gray-600 dark:text-gray-300">{movie.runtime} min</span>
                                    <span className="text-gray-600 dark:text-gray-300">•</span>
                                    <div className="flex gap-2">
                                        {movie.genres?.map(g => (
                                            <span key={g.id} className="text-blue-500 dark:text-blue-400">{g.name}</span>
                                        )).reduce((prev, curr) => [prev, ', ', curr])}
                                    </div>
                                </div>

                                <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-8 max-w-3xl">
                                    {movie.overview}
                                </p>

                                <div className="flex flex-wrap gap-4 mb-12">
                                    <button
                                        onClick={() => setShowTrailer(true)}
                                        className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(37,99,235,0.5)] hover:shadow-[0_0_30px_rgba(37,99,235,0.7)]"
                                    >
                                        <FaPlay /> Watch Trailer
                                    </button>
                                    <button
                                        onClick={() => {
                                            if (isInWatchlist(movie.id)) {
                                                removeFromWatchlist(movie.id);
                                            } else {
                                                addToWatchlist(movie);
                                            }
                                        }}
                                        className="px-8 py-3 bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 text-gray-900 dark:text-white rounded-xl font-bold flex items-center gap-2 backdrop-blur-md border border-black/10 dark:border-white/10 transition-all"
                                    >
                                        {isInWatchlist(movie.id) ? (
                                            <>
                                                <FaCheck className="text-green-500 dark:text-green-400" /> Added to Watchlist
                                            </>
                                        ) : (
                                            <>
                                                <FaPlus /> Add to Watchlist
                                            </>
                                        )}
                                    </button>
                                </div>

                                {/* Cast */}
                                <div className="mb-8">
                                    <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-gray-200">Top Cast</h3>
                                    <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                                        {credits?.cast?.slice(0, 10).map(person => (
                                            <div key={person.id} className="flex-shrink-0 w-24 text-center">
                                                <div className="w-20 h-20 mx-auto mb-2 rounded-full overflow-hidden bg-gray-200 dark:bg-gray-800">
                                                    {person.profile_path ? (
                                                        <img
                                                            src={`${IMAGE_BASE_URL}${person.profile_path}`}
                                                            alt={person.name}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center text-xs text-gray-500">No Img</div>
                                                    )}
                                                </div>
                                                <p className="text-xs font-medium text-gray-900 dark:text-white truncate">{person.name}</p>
                                                <p className="text-[10px] text-gray-500 dark:text-gray-400 truncate">{person.character}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>

                {/* Similar Movies */}
                <div className="mt-8">
                    <Carousel title="Similar Movies" movies={similar} onPlay={() => { }} />
                </div>
            </div>

            {showTrailer && (
                <TrailerModal movie={movie} onClose={() => setShowTrailer(false)} />
            )}
        </div>
    );
};

export default MovieDetails;
