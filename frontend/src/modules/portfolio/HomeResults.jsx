import React from 'react';
import CountUp from '@/shared/animations/CountUp';
import { about } from '@/shared/content/about';

const last = about.results.length - 1;
const join = (i) => (i === 0 ? '' : i === last ? ' and ' : ', ');

// The counts from my internship and my own projects, from `about.results`, said as one sentence. The numbers count up when they come on
// screen; screen readers get the finished sentence.
const HomeResults = () => (
    <section aria-labelledby="results-heading" className="py-16">
        <h2 id="results-heading" className="sr-only">Results so far</h2>
        <p className="sr-only">At work and in my own projects so far: {about.results.map(({ after, what }, i) => `${join(i)}${after} ${what}`).join('')}.</p>
        <p aria-hidden="true" className="max-w-4xl text-2xl md:text-4xl leading-snug text-cyber-text">
            At work and in my own projects so far:{' '}
            {about.results.map(({ after, what }, i) => (
                <React.Fragment key={what}>
                    {join(i)}<CountUp value={after} className="font-bold text-cyber-pink" /> {what}
                </React.Fragment>
            ))}.
        </p>
    </section>
);

export default HomeResults;
