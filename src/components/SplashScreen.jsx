import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaPlay, FaFilm } from 'react-icons/fa';

const SplashScreen = ({ onFinish }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onFinish();
        }, 2000);
        return () => clearTimeout(timer);
    }, [onFinish]);

    return (
        <div className="fixed inset-0 bg-[#0f1014] flex flex-col items-center justify-center z-50">
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.5 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative flex items-center justify-center"
            >
                {/* Logo Placeholder matching description: blue 3D movie clapper + play button */}
                <div className="relative w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center shadow-[0_0_50px_rgba(59,130,246,0.5)]">
                    <FaFilm className="text-white/30 text-5xl absolute transform -rotate-12" />
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg z-10">
                        <FaPlay className="text-blue-500 text-xl ml-1" />
                    </div>
                </div>
            </motion.div>
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="mt-8 text-3xl font-bold text-white tracking-[0.2em] uppercase"
            >
                Spotlight
            </motion.h1>
        </div>
    );
};

export default SplashScreen;
