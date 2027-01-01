import React from 'react';
import { twMerge } from 'tailwind-merge';

// `type` is passed through untouched on purpose: left undefined, a button inside a <form> still submits it
// (the Login/Register forms rely on that). Extra props (aria-*, data-*, title...) are forwarded too.
const CyberButton = ({ children, onClick, variant = 'primary', icon: Icon, className = '', disabled = false, type, ...rest }) => {
    const baseStyles = "relative px-6 py-3 font-mono font-bold transition-colors duration-fast group flex items-center gap-2 disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
        // OLD: bg-cyber-primary (Cyan) -> NEW: bg-cyber-pink (Your preference)
        primary: "bg-cyber-pink text-black hover:bg-white border border-transparent",

        // Kept Cyan as an "Alternative" option
        cyan: "bg-cyber-cyan text-black hover:bg-white border border-transparent",

        secondary: "border border-cyber-border text-cyber-text hover:border-cyber-pink hover:text-cyber-pink bg-cyber-panel",

        alert: "bg-cyber-offline text-black hover:bg-white",

        ghost: "text-cyber-muted hover:text-cyber-pink border border-transparent"
    };

    return (
        <button
            {...rest}
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={twMerge(baseStyles, variants[variant], className)}
        >
            {Icon && <Icon className="w-4 h-4" />}
            {children}
        </button>
    );
};

export default CyberButton;