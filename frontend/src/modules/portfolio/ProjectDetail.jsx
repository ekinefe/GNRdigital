import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, ExternalLink } from 'lucide-react';
import { Github } from '@/shared/ui/brandIcons';
import CyberButton from '@/shared/ui/CyberButton';
import PageShell from '@/shared/layout/PageShell';
import NotFound from '@/shared/errors/NotFound';
import LoadingLine from '@/shared/animations/LoadingLine';
import { useProjects } from '@/shared/content/useProjects';
import { projectDetails } from '@/shared/content/projectDetails';
import { useDocumentMeta } from '@/shared/hooks/useDocumentMeta';
import ProjectLogo from './ProjectLogo';
import ProjectSection from './ProjectSection';
import { STATUS, showPrivateRepo } from './projectStatus';

const WHAT_IT_MEANS = {
    live: 'Works today.',
    soon: 'Planned or in progress, not live yet. There is no address to open.',
    paused: 'On hold for now.',
};

// One project or tool on its own page (GNR-78). The text comes from projectDetails.js and goes deeper than the card in the list;
// a project without an entry there (for example one added in the admin panel) shows its summary and points.
const ProjectDetail = () => {
    const { id } = useParams();
    const { projects, toolProjects, ready } = useProjects();
    const project = [...projects, ...toolProjects].find((p) => p.id === id);
    useDocumentMeta(project
        ? { title: project.name, description: project.summary }
        : { title: 'Project', noindex: true });

    if (!project) return ready ? <NotFound /> : <PageShell><div className="pt-24"><LoadingLine>Loading...</LoadingLine></div></PageShell>;

    const status = STATUS[project.status] ?? STATUS.soon;
    const details = projectDetails[project.id];
    return (
        <PageShell>
            <article className="pt-16 md:pt-24 pb-24">
                <Link to="/projects" className="flex items-center gap-2 text-cyber-muted hover:text-cyber-pink transition-colors font-mono text-sm w-fit mb-10">
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" /> All projects
                </Link>

                <header className={`mb-12 ${project.image ? 'grid gap-10 lg:grid-cols-2 lg:items-center' : ''}`}>
                    <div className="min-w-0 max-w-3xl">
                        {project.logo && <ProjectLogo logo={project.logo} className="mb-6" />}
                        <p className="font-mono text-sm text-cyber-muted mb-2">{project.kind}</p>
                        <h1 className="text-4xl md:text-5xl font-mono font-bold text-white tracking-tighter mb-4 [overflow-wrap:anywhere]">{project.name}</h1>
                        <p className="flex flex-wrap items-center gap-3 font-mono text-sm mb-6">
                            <span className={`px-2 py-0.5 border rounded text-xs ${status.className}`}>{status.label}</span>
                            <span className="text-cyber-muted">{WHAT_IT_MEANS[project.status] ?? ''}</span>
                        </p>
                        <p className="font-mono text-cyber-text leading-relaxed">{details?.lead ?? project.summary}</p>
                        <div className="flex flex-wrap items-center gap-3 mt-8 empty:hidden">
                            {project.url && <a href={project.url} target="_blank" rel="noreferrer"><CyberButton variant="primary" icon={ExternalLink}>Live site</CyberButton></a>}
                            {project.repo ? (
                                <a href={project.repo} target="_blank" rel="noreferrer"><CyberButton variant="ghost" icon={Github}>Source code</CyberButton></a>
                            ) : project.status === 'live' && showPrivateRepo(project) ? <span className="text-cyber-muted text-xs font-mono">PRIVATE REPO</span> : null}
                            {project.caseStudy && <Link to={project.caseStudy}><CyberButton variant="ghost" icon={BookOpen}>Case study</CyberButton></Link>}
                        </div>
                    </div>
                    {project.image && <img src={project.image} alt={project.imageAlt} width="1280" height="720" className="w-full h-auto border border-cyber-border" />}
                </header>

                {details?.facts && (
                    <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-5 py-6 border-y border-cyber-border/40 font-mono text-sm">
                        {details.facts.map(([label, value]) => (
                            <div key={label}>
                                <dt className="text-cyber-muted mb-1">{label}</dt>
                                <dd className="text-white">{value}</dd>
                            </div>
                        ))}
                    </dl>
                )}

                {details
                    ? details.sections.map((section, i) => <ProjectSection key={section.title} id={`section-${i}`} {...section} />)
                    : project.points.length > 0 && <ProjectSection id="what" title="What it does" points={project.points} />}
                {project.tech.length > 0 && <ProjectSection id="built" title="Built with" text={[project.tech.join(', ')]} />}
                {project.learned && <ProjectSection id="learned" title="What I learned" text={[project.learned]} />}
            </article>
        </PageShell>
    );
};

export default ProjectDetail;
