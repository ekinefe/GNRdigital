import React from 'react';
import { profile } from '@/shared/config/profile';
import { Link } from 'react-router-dom';
import { Mail, FileText } from 'lucide-react';
import { Github, Linkedin } from '@/shared/ui/brandIcons';
import CyberButton from '@/shared/ui/CyberButton';
import avatar from '@/assets/AboutMe/avatar.jpg';
import PageShell from '@/shared/layout/PageShell';
import PageHeader from '@/shared/layout/PageHeader';
import SectionHeading from '@/shared/ui/SectionHeading';
import ProjectTile from './ProjectTile';
import { about, skillGroups } from '@/shared/content/about';
import { useProjects } from '@/shared/content/useProjects';
import { useDocumentMeta } from '@/shared/hooks/useDocumentMeta';
import { useJsonLd } from '@/shared/hooks/useJsonLd';
import { brand } from '@/shared/config/brand';

// schema.org Person for search engines; built from profile and about data so it never drifts from the page.
const PERSON = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: about.name,
    jobTitle: 'Computer science student and junior full-stack developer',
    url: brand.publicUrl,
    sameAs: [profile.github, profile.linkedin],
    address: { '@type': 'PostalAddress', addressLocality: profile.location.city, addressCountry: profile.location.country },
    knowsAbout: about.skills.programming,
};

// One part of the page. On wide screens the heading stands on the left, so the parts are easy to find while scrolling.
const Part = ({ id, title, children }) => (
    <section aria-labelledby={`about-${id}`} className="grid gap-x-12 gap-y-8 py-14 border-t border-cyber-border lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <SectionHeading id={`about-${id}`} title={title} className="lg:sticky lg:top-24 lg:self-start" />
        <div className="min-w-0">{children}</div>
    </section>
);

const AboutMe = () => {
    const { aboutProjects } = useProjects();
    useDocumentMeta({ title: 'About', description: 'Who I am, what I have built and what I work with.' });
    useJsonLd('person', PERSON);
    return (
        <PageShell>

                <PageHeader title="About" description="Who I am, what I have built and what I work with." />

                <section aria-label="Profile" className="mb-16">
                    <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
                        {/* Left: Avatar with Pink Border */}
                        <div className="w-56 h-56 flex-shrink-0 bg-cyber-black flex items-center justify-center overflow-hidden">
                            <img src={avatar} alt="Ekin Efe Gungor" className="w-full h-full object-cover " />
                        </div>

                        {/* Right: Info */}
                        <div className="flex-1 min-w-0 space-y-6">
                            <div>
                                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-3 [overflow-wrap:anywhere]">
                                    {about.name}
                                </h2>
                                <p className="text-lg text-white">{about.role.split(' | ').join(', ')}</p>
                            </div>

                            <p className="text-cyber-text text-base leading-relaxed max-w-2xl">
                                {about.intro}
                            </p>
                            <p className="text-cyber-text text-base leading-relaxed max-w-2xl" data-testid="name-story">
                                {about.nameStory}
                            </p>

                            <p className="text-sm text-cyber-muted">
                                {profile.location.city}, {profile.location.countryName}. {Object.entries(about.languages).map(([lang, level]) => `${lang} (${level})`).join(', ')}.
                            </p>

                            {/* Actions */}
                            <div className="flex flex-wrap gap-2 pt-2">
                                <a href={profile.cv} target="_blank" rel="noreferrer">
                                    <CyberButton variant="primary" icon={FileText}>View CV</CyberButton>
                                </a>
                                <a href={`mailto:${profile.email}`}>
                                    <CyberButton variant="ghost" icon={Mail}>Email me</CyberButton>
                                </a>
                                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                                    <CyberButton variant="ghost" icon={Linkedin}>LinkedIn</CyberButton>
                                </a>
                                <a href={profile.github} target="_blank" rel="noreferrer">
                                    <CyberButton variant="ghost" icon={Github}>GitHub</CyberButton>
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="pb-16">
                    <Part id="summary" title="Professional summary">
                        <p className="max-w-3xl text-lg leading-relaxed text-cyber-text">{about.summary}</p>
                    </Part>

                    <Part id="skills" title="Skills">
                        <dl className="space-y-5">
                            {skillGroups.map(({ key, label }) => (
                                <div key={key} className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-6 text-base leading-relaxed">
                                    <dt className="font-bold text-white">{label}</dt>
                                    <dd className="max-w-3xl text-cyber-text">{about.skills[key].join(', ')}</dd>
                                </div>
                            ))}
                        </dl>
                    </Part>

                    {/* Education and experience, newest first */}
                    {about.log.map((group) => (
                        <Part key={group.key} id={group.key} title={group.title}>
                            <ol className="space-y-12">
                                {group.entries.map((entry) => (
                                    <li key={`${entry.when}-${entry.title}`} className="max-w-3xl">
                                        <h3 className="text-xl md:text-2xl font-bold text-white">{entry.title}</h3>
                                        <p className="mt-1 text-base text-cyber-pink">{entry.org && `${entry.org}, `}{entry.when}</p>
                                        {entry.text && <p className="mt-4 text-base leading-relaxed text-cyber-text">{entry.text}</p>}
                                        {entry.points && (
                                            <ul className="mt-4 list-disc pl-5 space-y-2 text-base leading-relaxed text-cyber-text marker:text-cyber-pink">
                                                {entry.points.map((point) => <li key={point}>{point}</li>)}
                                            </ul>
                                        )}
                                    </li>
                                ))}
                            </ol>
                        </Part>
                    ))}

                    <Part id="certificates" title="Certificates and courses">
                        <ul className="space-y-3 text-base leading-relaxed text-cyber-text">
                            {about.certificates.map((c) => (
                                <li key={c.name}><span className="font-bold text-white">{c.name}</span>, {c.issuer} ({c.when})</li>
                            ))}
                        </ul>
                    </Part>

                    <section aria-labelledby="about-projects" className="py-14 border-t border-cyber-border">
                        <SectionHeading
                            id="about-projects"
                            title="Projects"
                            action={<Link to="/projects"><CyberButton variant="secondary">All projects</CyberButton></Link>}
                        />
                        <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                            {aboutProjects.map((project) => <ProjectTile key={project.id} project={project} />)}
                        </ul>
                    </section>
                </div>
        </PageShell>
    );
};

export default AboutMe;
