import React from 'react';

// One heading style for the sections inside a page, and an optional action (a link or button) on the right from md up.
// Write the title as a normal sentence: it is shown as written.
//
//   id      put the same id in the section's aria-labelledby
export default function SectionHeading({ id, title, action, className = 'mb-8' }) {
    return (
        <div className={`flex flex-col gap-3 md:flex-row md:items-center md:justify-between ${className}`}>
            <h2 id={id} className="min-w-0 text-2xl md:text-3xl font-bold text-white tracking-tight leading-tight [overflow-wrap:anywhere]">{title}</h2>
            {action && <div className="shrink-0">{action}</div>}
        </div>
    );
}
