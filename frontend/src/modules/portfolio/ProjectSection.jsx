import React from 'react';
import SectionHeading from '@/shared/ui/SectionHeading';

// One part of a project page. On wide screens the heading stands on the left and the text on the right, so the page uses its
// width while the lines stay short; on small screens they stack. `figure` is { src, alt, caption, width, height }.
const ProjectSection = ({ id, title, text = [], points = [], figure }) => (
    <section aria-labelledby={id} className="grid gap-x-12 gap-y-5 py-12 border-b border-cyber-border/40 last:border-b-0 lg:items-start lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <SectionHeading id={id} title={title} className="" />
        <div className="min-w-0 space-y-5 font-mono text-sm md:text-base leading-relaxed text-cyber-text">
            {text.map((paragraph) => <p key={paragraph} className="max-w-3xl">{paragraph}</p>)}
            {points.length > 0 && (
                <ul className="max-w-3xl space-y-3">
                    {points.map((point) => (
                        <li key={point} className="flex gap-3">
                            <span aria-hidden="true" className="text-cyber-pink">&gt;</span>
                            <span className="min-w-0">{point}</span>
                        </li>
                    ))}
                </ul>
            )}
            {figure && (
                <figure className="pt-3">
                    <img src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} loading="lazy" className="w-full h-auto border border-cyber-border" />
                    <figcaption className="mt-3 text-sm text-cyber-muted">{figure.caption}</figcaption>
                </figure>
            )}
        </div>
    </section>
);

export default ProjectSection;
