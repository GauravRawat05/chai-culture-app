import React, { type ReactNode } from 'react';
import { motion } from 'framer-motion';

export const InvitationCard: React.FC<{ children: ReactNode }> = ({ children }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} // Apple-like ease
            className="max-w-3xl w-full mx-auto"
        >
            <div
                className="relative bg-cream/30 backdrop-blur-xl border border-white/40 shadow-2xl rounded-2xl p-8 md:p-12 lg:p-16 overflow-hidden"
                style={{
                    boxShadow: '0 25px 50px -12px rgba(44, 24, 16, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.4) inset'
                }}
            >
                {/* Noise texture overlay for premium paper feel - generated via CSS radial gradient trick */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")` }}>
                </div>

                {/* Golden Frame Border */}
                <div className="absolute inset-4 border border-royal-gold/20 rounded-xl pointer-events-none z-10"></div>
                <div className="absolute inset-[18px] border border-royal-gold/10 rounded-[10px] pointer-events-none z-10"></div>

                <div className="relative z-20">
                    {children}
                </div>
            </div>
        </motion.div>
    );
};
