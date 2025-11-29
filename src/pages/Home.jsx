import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import NewTrailerList from '../components/NewTrailerList';
import ContinueWatching from '../components/ContinueWatching';
import Carousel from '../components/Carousel';
import TrailerModal from '../components/TrailerModal';
import { useMovies } from '../hooks/useMovies';

const Home = () => {
    const { trending, popular, upcoming, loading } = useMovies();
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [heroMovies, setHeroMovies] = useState([]);

    useEffect(() => {
        if (trending.length > 0) {
            setHeroMovies(trending);
        }
    }, [trending]);

    const handlePlay = (movie) => {
        setSelectedMovie(movie);
    };

    const handleUpdateHero = (movie) => {
        // When clicking a side item, update hero to show that movie
        setHeroMovies([movie]);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0f1014] flex items-center justify-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0f1014] text-white font-sans selection:bg-blue-500 selection:text-white overflow-hidden">
            <Sidebar />
            <Navbar />

            <div className="pl-0 md:pl-28 pr-6 pt-24 pb-6 max-w-[1920px] mx-auto h-screen flex flex-col">
                <div className="flex flex-col lg:flex-row gap-8 flex-1 overflow-hidden">
                    {/* Left Column Content */}
                    <div className="hidden lg:flex w-80 flex-shrink-0 flex-col gap-6 h-full overflow-y-auto scrollbar-hide pb-20">
                        <NewTrailerList movies={upcoming} onPlay={handleUpdateHero} />
                        <ContinueWatching movies={popular} />
                    </div>

                    {/* Main Content Area */}
                    <div className="flex-1 h-full overflow-y-auto scrollbar-hide rounded-[30px] pb-20">
                        <HeroSection movies={heroMovies} onPlay={handlePlay} />

                        <div className="px-2">
                            <Carousel title="You Might Like" movies={trending} onPlay={handlePlay} />
                            <Carousel title="Popular Now" movies={popular} onPlay={handlePlay} />
                        </div>
                    </div>
                </div>
            </div>

            {selectedMovie && (
                <TrailerModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
            )}
        </div>
    );
};

export default Home;
