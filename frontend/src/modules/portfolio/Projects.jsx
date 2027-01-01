import React from 'react';
import PageShell from '@/shared/layout/PageShell';
import PageHeader from '@/shared/layout/PageHeader';
import SectionHeading from '@/shared/ui/SectionHeading';
import ProjectEntry from './ProjectEntry';
import ProjectRow from './ProjectRow';
import { experiments } from '@/shared/content/projects';
import { useProjects } from '@/shared/content/useProjects';
import { useDocumentMeta } from '@/shared/hooks/useDocumentMeta';

const AboutMe = () => {
    const { projects, toolProjects, featuredProjects } = useProjects();
    const others = projects.filter((p) => !p.featured);
    useDocumentMeta({ title: 'Projects', description: 'Things I have built: what they do, where they stand and the tech behind them.' });
    return (
        <PageShell>
                <PageHeader title="Portfolio" description="Things I have built: what they do, where they stand and the tech behind them." />

                <div className="space-y-16 pb-24">
                    {featuredProjects.length > 0 && (
                        <section aria-labelledby="projects-selected">
                            <SectionHeading id="projects-selected" title="Selected projects" />
                            <div className="space-y-12">
                                {featuredProjects.map((project) => <ProjectEntry key={project.id} project={project} detailed />)}
                            </div>
                        </section>
                    )}

                    {others.length > 0 && (
                        <section aria-labelledby="projects-more">
                            <SectionHeading id="projects-more" title="More projects" />
                            <ul className="grid gap-x-12 lg:grid-cols-2">
                                {others.map((project) => <ProjectRow key={project.id} project={project} />)}
                            </ul>
                        </section>
                    )}

                    {/* Tools that are their own projects */}
                    <section aria-labelledby="projects-tools">
                        <SectionHeading id="projects-tools" title="Separate tools" />
                        <div className="space-y-12">
                            {toolProjects.map((project) => <ProjectEntry key={project.id} project={project} detailed />)}
                        </div>
                    </section>

                    <section aria-labelledby="projects-experiments">
                        <SectionHeading id="projects-experiments" title="Experiments and utilities" />
                        <ul className="space-y-4 max-w-3xl text-cyber-text text-sm leading-relaxed">
                                {experiments.map((item) => (
                                    <li key={item.name}>
                                        <span className="text-white font-bold">{item.name}:</span> {item.text}
                                    </li>
                                ))}
                            </ul>
                    </section>
                </div>
        </PageShell>
    );
};

export default AboutMe;