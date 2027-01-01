import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

// Shared frame for Privacy and Terms: back link, title, numbered sections, last-updated line.
// A plain document column (no card), narrow enough for comfortable line length.
export const LegalLayout = ({ title, version, updated, children }) => (
    <main id="main" className="min-h-screen p-4 py-12 flex justify-center">
        <div className="max-w-3xl w-full">
            <div className="mb-6">
                <Link to="/" className="flex items-center gap-2 text-cyber-muted hover:text-cyber-pink transition-colors font-mono text-sm w-fit">
                    <ArrowLeft className="w-4 h-4" /> Back to home
                </Link>
            </div>

            <div className="relative">
                <div className="flex items-center gap-4 border-b border-cyber-border pb-6 mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white tracking-tight">{title}</h1>
                        <p className="text-sm text-cyber-muted mt-1">{version ? `Version ${version}. ` : ''}Last updated: <time dateTime={updated}>{updated}</time></p>
                    </div>
                </div>

                <div className="space-y-8 font-mono text-sm leading-relaxed text-gray-300">{children}</div>
            </div>
        </div>
    </main>
);

export const Section = ({ n, title, children }) => (
    <section>
        <h2 className="text-white font-bold text-lg mb-2">
            {n ? `${Number(n)}. ` : ''}{title}
        </h2>
        <div className="text-cyber-text space-y-3">{children}</div>
    </section>
);
