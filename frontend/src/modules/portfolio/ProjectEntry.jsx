import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, BookOpen } from 'lucide-react';
import { Github } from '@/shared/ui/brandIcons';
import CyberButton from '@/shared/ui/CyberButton';
import ProjectLogo from './ProjectLogo';
import { statusNote, showPrivateRepo } from './projectStatus';

// One project, shared by Projects (detailed) and About (compact). `points` limits how many points show.
const ProjectEntry = ({ project, points = project.points.length, detailed = false }) => {
    const note = statusNote(project);
    const withImage = detailed && project.image;
    return (
        <div className="pt-8 border-t border-cyber-border/60">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-x-6 gap-y-2 mb-5">
                <div className="min-w-0">
                    <h3 className="text-xl font-bold text-white">
                        {detailed ? <Link to={`/projects/${project.id}`} className="hover:text-cyber-pink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyber-cyan">{project.name}</Link> : project.name}
                    </h3>
                    {detailed && note && <p className="mt-1 text-sm text-cyber-muted">{note}</p>}
                    {detailed && <p className="mt-2 max-w-3xl text-cyber-text leading-relaxed">{project.summary}</p>}
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0 -ml-6 sm:ml-0 empty:hidden">
                    {project.repo ? (
                        <a href={project.repo} target="_blank" rel="noreferrer">
                            <CyberButton variant="ghost" icon={Github}>Source code</CyberButton>
                        </a>
                    ) : project.status === 'live' && showPrivateRepo(project) ? (
                        <span className="px-6 py-3 text-cyber-muted text-sm">Private repo</span>
                    ) : null}
                    {project.url && (
                        <a href={project.url} target="_blank" rel="noreferrer">
                            <CyberButton variant="ghost" icon={ExternalLink}>Live site</CyberButton>
                        </a>
                    )}
                    {detailed && project.caseStudy && (
                        <Link to={project.caseStudy}>
                            <CyberButton variant="ghost" icon={BookOpen}>Case study</CyberButton>
                        </Link>
                    )}
                </div>
            </div>
            {/* With a screenshot: on wide screens it sits beside the points (about 60/40) instead of spanning the whole width. */}
            <div className={`${withImage ? 'lg:grid lg:grid-cols-[3fr_2fr] lg:gap-10 lg:items-start' : ''} ${detailed && project.logo ? 'flex flex-col sm:flex-row gap-6 items-start' : ''}`}>
                {detailed && project.logo && <ProjectLogo logo={project.logo} />}
                {withImage && (
                    <img src={project.image} alt={project.imageAlt} loading="lazy" width="1280" height="720" className="w-full h-auto mb-5 lg:mb-0" />
                )}
                <div className="text-sm leading-relaxed text-cyber-text">
                    <ul className="space-y-3 max-w-3xl">
                        {project.points.slice(0, points).map((point) => <li key={point}>{point}</li>)}
                        {detailed && project.learned && <li>What I learned: {project.learned}</li>}
                    </ul>
                    <p className="mt-4 text-cyber-muted">{project.tech.join(', ')}</p>
                </div>
            </div>
        </div>
    );
};

export default ProjectEntry;
