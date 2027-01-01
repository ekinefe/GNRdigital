import React from 'react';
import { about } from '@/shared/content/about';

// The counts from my internship, from `about.results`, said as one sentence.
const HomeResults = () => {
    const last = about.results.length - 1;
    return (
        <section aria-labelledby="results-heading" className="py-16">
            <h2 id="results-heading" className="sr-only">Results so far</h2>
            <p className="max-w-4xl text-2xl md:text-3xl leading-snug text-cyber-muted">
                At my internship so far:{' '}
                {about.results.map(({ after, what }, i) => (
                    <React.Fragment key={what}>
                        {i > 0 && (i === last ? ' and ' : ', ')}
                        <span className="text-white">{after} {what}</span>
                    </React.Fragment>
                ))}.
            </p>
        </section>
    );
};

export default HomeResults;
