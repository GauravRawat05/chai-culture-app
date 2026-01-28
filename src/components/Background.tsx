import React, { type ReactNode } from 'react';

export const Background: React.FC<{ children: ReactNode }> = ({ children }) => {
    return (
        <div className="min-h-screen w-full relative bg-cream overflow-hidden flex items-center justify-center p-4">
            {/* Pattern Watermark Layer - adjusted opacity for subtlety */}
            <div
                className="absolute inset-0 bg-royal-pattern bg-repeat opacity-[0.07] bg-[length:400px_400px] pointer-events-none mix-blend-multiply"
            ></div>

            {/* Vignette for focus */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(44,24,16,0.05)_100%)] pointer-events-none"></div>

            {/* Content */}
            <div className="relative z-10 w-full">
                {children}
            </div>
        </div>
    );
};
