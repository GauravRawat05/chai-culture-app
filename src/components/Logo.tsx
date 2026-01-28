import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "h-24 w-auto" }) => {
    return (
        <div className={`relative flex items-center justify-center ${className}`}>
            {/* Fallback SVG if image fails or just use the image */}
            <img src="/logo.png" alt="Chai Culture Logo" className="h-full w-full object-contain" />
        </div>
    );
};
