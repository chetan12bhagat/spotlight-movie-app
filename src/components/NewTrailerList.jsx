import React from 'react';
import { IMAGE_BASE_URL } from '../api/tmdb';
import { FaPlay } from 'react-icons/fa';

const NewTrailerList = ({ movies, onPlay }) => {
    return (
        <div className="glass rounded-[30px] p-6 h-full">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">New Trailers</h3>
            <div className="flex flex-col gap-6">
                {movies.slice(0, 4).map((movie) => (
                    <div
                        key={movie.id}
                        className="flex gap-4 items-center group cursor-pointer"
                        onClick={() => onPlay(movie)}
                    >
                        <div className="relative w-28 h-20 rounded-xl overflow-hidden flex-shrink-0">
                            <img
                                src={`${IMAGE_BASE_URL}${movie.backdrop_path || movie.poster_path}`}
                                alt={movie.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                            <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                                    <FaPlay className="text-white text-xs ml-0.5" />
                                </div>
                            </div>
                        </div>
                        <div className="flex-1">
                            <h4 className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-2 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors leading-tight mb-1">{movie.title}</h4>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{movie.release_date?.split('-')[0]}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default NewTrailerList;
