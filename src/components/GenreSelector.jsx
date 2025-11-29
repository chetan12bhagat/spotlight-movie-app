import React, { useEffect, useState } from 'react';
import { fetchGenres } from '../api/tmdb';
import clsx from 'clsx';

const GenreSelector = ({ selectedGenres, onToggle }) => {
    const [genres, setGenres] = useState([]);

    useEffect(() => {
        const loadGenres = async () => {
            try {
                const data = await fetchGenres();
                setGenres(data);
            } catch (error) {
                console.error("Failed to load genres", error);
            }
        };
        loadGenres();
    }, []);

    return (
        <div className="flex flex-wrap gap-3">
            {genres.map((genre) => {
                const isSelected = selectedGenres.includes(genre.id);
                return (
                    <button
                        key={genre.id}
                        type="button"
                        onClick={() => onToggle(genre.id)}
                        className={clsx(
                            "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border",
                            isSelected
                                ? "bg-blue-600 border-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]"
                                : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:text-white"
                        )}
                    >
                        {genre.name}
                    </button>
                );
            })}
        </div>
    );
};

export default GenreSelector;
