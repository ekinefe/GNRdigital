import React from 'react';

// The top of every page except Home: the page name and an optional line under it (docs/brand.md, Layout).
//
//   title        the page name, e.g. "Contact"
//   description  optional one-line intro under the title
//   children     optional extra content under the description
export default function PageHeader({ title, description, children }) {
    return (
        <header className="pt-16 md:pt-24 pb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tighter leading-none [overflow-wrap:anywhere]">{title}</h1>
            {description && <p className="mt-5 text-cyber-text text-base md:text-lg leading-relaxed max-w-2xl">{description}</p>}
            {children}
        </header>
    );
}
