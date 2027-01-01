import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '@/shared/ui/SectionHeading';
import { useReducedEffects } from '@/shared/config/effects';
import { useInView } from '@/shared/hooks/useInView';

export const SLIDE_MS = 3500;
const MOST_VISIBLE = 3; // cards side by side on wide screens

const ProjectCard = ({ project, copy }) => {
    const cover = project.cover ?? project.image;
    return (
        <li aria-hidden={copy || undefined} className="relative shrink-0 snap-start basis-full sm:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)] flex flex-col bg-cyber-panel group">
            {cover
                ? <img src={cover} alt="" width="1280" height="720" loading="lazy" className="w-full aspect-video object-cover object-top" />
                : <p aria-hidden="true" className="aspect-video flex items-center px-6 bg-cyber-border/40 text-lg leading-snug text-cyber-text">{project.points[0]}</p>}
            <div className="flex flex-col flex-1 p-6">
                <h3 className="text-xl font-bold text-white group-hover:text-cyber-pink transition-colors duration-fast">
                    {/* The link covers the whole card. */}
                    <Link to={`/projects/${project.id}`} tabIndex={copy ? -1 : undefined} className="after:absolute after:inset-0 focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-cyber-cyan">{project.name}</Link>
                </h3>
                <p className="mt-2 text-base leading-relaxed text-cyber-text">{project.summary}</p>
                <p className="mt-4 mb-5 text-sm text-cyber-muted">{project.tech.slice(0, 3).join(', ')}</p>
                <span aria-hidden="true" className="mt-auto text-base font-bold text-cyber-pink">See details</span>
            </div>
        </li>
    );
};

// The selected projects, three at a time on wide screens. Every SLIDE_MS the row moves one card to the left and starts over
// after the last one. It waits while the mouse or the keyboard focus is on it, off screen and in a hidden tab; a touch, the
// pause button and reduced effects stop it. The row is a normal scroll container, so swiping works as everywhere else.
const ProjectSlider = ({ projects }) => {
    const row = useRef(null);
    const [wrap, inView] = useInView();
    const reduced = useReducedEffects();
    const [playing, setPlaying] = useState(true);
    const [held, setHeld] = useState(false);
    const count = projects.length;
    const loops = count > MOST_VISIBLE;

    const move = (by) => {
        const el = row.current;
        const [first, second] = el?.children ?? [];
        if (!second) return;
        const step = second.offsetLeft - first.offsetLeft;
        let at = step ? Math.round(el.scrollLeft / step) : 0;
        // The copies after the last card look the same as the first cards, so this jump is not visible.
        if (loops && by > 0 && at >= count) at -= count;
        else if (loops && by < 0 && at <= 0) at += count;
        el.scrollTo({ left: at * step, behavior: 'instant' });
        el.scrollTo({ left: (at + by) * step, behavior: reduced ? 'instant' : 'smooth' });
    };

    const runs = loops && playing && !held && inView && !reduced;
    useEffect(() => {
        if (!runs) return undefined;
        const timer = setInterval(() => { if (!document.hidden) move(1); }, SLIDE_MS);
        return () => clearInterval(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps -- move reads the row and the count, which "runs" and the list cover
    }, [runs, count]);

    const button = 'inline-flex items-center justify-center w-11 h-11 text-cyber-text hover:text-cyber-pink transition-colors duration-fast focus:outline-none focus-visible:ring-2 focus-visible:ring-cyber-cyan';
    return (
        <section ref={wrap} aria-labelledby="featured-heading" className="py-16">
            <SectionHeading
                id="featured-heading"
                title="Selected projects"
                action={
                    <div className="flex items-center -ml-3 md:ml-0">
                        <button type="button" aria-label="Previous project" onClick={() => move(-1)} className={button}><ChevronLeft className="w-5 h-5" aria-hidden="true" /></button>
                        {loops && !reduced && (
                            <button type="button" aria-label={playing ? 'Stop the moving row' : 'Move the row by itself'} onClick={() => setPlaying((p) => !p)} className={button}>
                                {playing ? <Pause className="w-4 h-4" aria-hidden="true" /> : <Play className="w-4 h-4" aria-hidden="true" />}
                            </button>
                        )}
                        <button type="button" aria-label="Next project" onClick={() => move(1)} className={button}><ChevronRight className="w-5 h-5" aria-hidden="true" /></button>
                    </div>
                }
            />
            <ul
                ref={row}
                data-testid="project-row"
                onMouseEnter={() => setHeld(true)}
                onMouseLeave={() => setHeld(false)}
                onFocus={() => setHeld(true)}
                onBlur={() => setHeld(false)}
                onTouchStart={() => setPlaying(false)}
                className="relative flex gap-6 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
                {projects.map((p) => <ProjectCard key={p.id} project={p} />)}
                {loops && projects.slice(0, MOST_VISIBLE).map((p) => <ProjectCard key={`copy-${p.id}`} project={p} copy />)}
            </ul>
        </section>
    );
};

export default ProjectSlider;
