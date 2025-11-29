import React from 'react';
import clsx from 'clsx';

const RatingBadge = ({ rating, className }) => {
    if (rating === undefined || rating === null) return null;

    const colorClass =
        rating >= 7 ? 'bg-green-500/20 text-green-400 border-green-500/30' :
            rating >= 5 ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                'bg-red-500/20 text-red-400 border-red-500/30';

    return (
        <span className={clsx(
            "px-3 py-1 text-xs font-bold rounded-full border backdrop-blur-sm flex items-center justify-center",
            colorClass,
            className
        )}>
            {rating.toFixed(1)}
        </span>
    );
};

export default RatingBadge;
