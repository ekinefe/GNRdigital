import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { Github } from '@/shared/ui/brandIcons';
import CyberButton from '@/shared/ui/CyberButton';
import ProjectLogo from './ProjectLogo';
import { statusNote } from './projectStatus';

// One selected project on the Portfolio page: a picture beside the text on wide screens, and a button to its own page.
const ProjectEntry = ({ project }) => {
    const note = statusNote(project);
    const picture = project.cover ?? project.image;
    return (
        <article className={`bg-cyber-panel ${picture ? 'lg:grid lg:grid-cols-2 lg:items-stretch' : ''}`}>
            {picture && (
                <img src={picture} alt={project.cover ? '' : project.imageAlt} loading="lazy" width="1280" height="720" className="w-full h-auto lg:h-full object-cover object-left-top" />
            )}
            <div className="min-w-0 p-6 md:p-10">
                <div className="flex items-center gap-4">
                    {project.logo && <ProjectLogo logo={project.logo} className="w-12 h-12 sm:w-12 sm:h-12" />}
                    <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                        <Link to={`/projects/${project.id}`} className="hover:text-cyber-pink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyber-cyan">{project.name}</Link>
                    </h3>
                </div>
                {note && <p className="mt-2 text-sm text-cyber-beta">{note}</p>}
                <p className="mt-4 max-w-3xl text-lg leading-relaxed text-white">{project.summary}</p>
                <ul className="mt-5 max-w-3xl list-disc pl-5 space-y-2 text-base leading-relaxed text-cyber-text marker:text-cyber-pink">
                    {project.points.map((point) => <li key={point}>{point}</li>)}
                    {project.learned && <li>What I learned: {project.learned}</li>}
                </ul>
                <p className="mt-5 text-sm text-cyber-muted">Built with {project.tech.join(', ')}</p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link to={`/projects/${project.id}`} aria-label={`See details of ${project.name}`}><CyberButton variant="primary">See details</CyberButton></Link>
                    {project.url && <a href={project.url} target="_blank" rel="noreferrer"><CyberButton variant="ghost" icon={ExternalLink}>Live site</CyberButton></a>}
                    {project.repo && <a href={project.repo} target="_blank" rel="noreferrer"><CyberButton variant="ghost" icon={Github}>Source code</CyberButton></a>}
                </div>
            </div>
        </article>
    );
};

export default ProjectEntry;
