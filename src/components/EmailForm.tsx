import React, { useState } from 'react';
import { ChevronRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const EmailForm: React.FC = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setStatus('loading');
        // Simulate API call
        setTimeout(() => {
            setStatus('success');
            setEmail('');
        }, 1500);
    };

    return (
        <div className="w-full max-w-md mx-auto mt-8">
            <AnimatePresence mode="wait">
                {status === 'success' ? (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="bg-green-50/50 border border-green-200 text-green-800 px-6 py-4 rounded-lg flex items-center justify-center space-x-2 text-sm font-medium backdrop-blur-sm"
                    >
                        <Check className="w-4 h-4" />
                        <span>You are on the list. We'll be in touch.</span>
                    </motion.div>
                ) : (
                    <motion.form
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleSubmit}
                        className="relative flex flex-col sm:flex-row gap-3"
                    >
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="flex-1 bg-cream/40 border border-royal-gold/30 text-deep-brown placeholder:text-deep-brown/50 px-5 py-3 rounded-lg focus:outline-none focus:border-royal-gold/80 focus:shadow-[0_0_15px_rgba(212,175,55,0.15)] transition-all duration-300 backdrop-blur-sm"
                            required
                        />
                        <motion.button
                            type="submit"
                            disabled={status === 'loading'}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="relative overflow-hidden bg-deep-brown text-royal-gold px-6 py-3 rounded-lg font-medium hover:bg-deep-brown-light transition-all flex items-center justify-center shadow-lg hover:shadow-xl disabled:opacity-80 disabled:cursor-not-allowed group border border-royal-gold/10"
                        >
                            {/* Shimmer Overlay */}
                            <motion.div
                                className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-royal-gold/20 to-transparent -skew-x-12"
                                initial={{ x: '-250%' }}
                                animate={{ x: '250%' }}
                                transition={{
                                    repeat: Infinity,
                                    repeatDelay: 3,
                                    duration: 1.5,
                                    ease: "easeInOut"
                                }}
                            />

                            <span className="relative z-10 flex items-center">
                                {status === 'loading' ? 'Joining...' : 'Notify Me'}
                                {status !== 'loading' && <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />}
                            </span>
                        </motion.button>
                    </motion.form>
                )}
            </AnimatePresence>

            <p className="text-center text-deep-brown/60 text-xs mt-4 font-sans tracking-wide">
                Join the waitlist for exclusive early access.
            </p>
        </div>
    );
};
