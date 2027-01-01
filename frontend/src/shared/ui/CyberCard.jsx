import React from 'react';

const CyberCard = ({ children, title, className = "" }) => {
    return (
        <div className={`relative bg-cyber-panel p-6 ${className}`}>

            {title && (
                <h3 className="text-lg font-bold text-white mb-3">
                    {title}
                </h3>
            )}
            <div className="text-cyber-text font-mono text-sm leading-relaxed">
                {children}
            </div>
        </div>
    );
};

export default CyberCard;