import React from 'react';
import { Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';

export const SocialIcons: React.FC = () => {
    const iconClass = "w-5 h-5 text-deep-brown hover:text-royal-gold transition-colors duration-300 cursor-pointer";

    return (
        <div className="flex space-x-6 mt-6 justify-center">
            <a href="#" aria-label="Instagram" className="p-2 bg-cream/50 rounded-full hover:bg-cream/80 transition-all shadow-sm hover:shadow-md">
                <Instagram className={iconClass} />
            </a>
            <a href="#" aria-label="Facebook" className="p-2 bg-cream/50 rounded-full hover:bg-cream/80 transition-all shadow-sm hover:shadow-md">
                <Facebook className={iconClass} />
            </a>
            <a href="#" aria-label="Twitter" className="p-2 bg-cream/50 rounded-full hover:bg-cream/80 transition-all shadow-sm hover:shadow-md">
                <Twitter className={iconClass} />
            </a>
            <a href="#" aria-label="LinkedIn" className="p-2 bg-cream/50 rounded-full hover:bg-cream/80 transition-all shadow-sm hover:shadow-md">
                <Linkedin className={iconClass} />
            </a>
        </div>
    );
};
