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
import ProjectEntry from './ProjectEntry';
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

                {/* Details Section */}
                <div className="pb-16 space-y-16">

                    <div>
                        <SectionHeading title="Professional summary" />
                        <p className="max-w-3xl text-base leading-relaxed text-cyber-text">{about.summary}</p>
                    </div>

                    {/* Skills, grouped and readable */}
                    <div>
                        <SectionHeading title="Skills" />
                        <dl className="divide-y divide-cyber-border/60" aria-label="Skills">
                            {skillGroups.map(({ key, label }) => (
                                <div key={key} className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-6 py-3">
                                    <dt className="text-sm text-white">{label}</dt>
                                    <dd className="font-mono text-sm text-cyber-text leading-relaxed">{about.skills[key].join(', ')}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    {/* Education and experience: the dates on the left, newest first */}
                    {about.log.map((group) => (
                        <div key={group.key}>
                            <SectionHeading title={group.title} />
                            <ol className="space-y-10">
                                {group.entries.map((entry) => (
                                    <li key={`${entry.when}-${entry.title}`} className="grid gap-x-10 gap-y-1 md:grid-cols-[16rem_minmax(0,1fr)]">
                                        <p className="text-sm text-cyber-muted md:pt-1">{entry.when}</p>
                                        <div className="max-w-3xl">
                                            <h3 className="text-lg font-bold text-white">{entry.title}</h3>
                                            {entry.org && <p className="text-cyber-text text-sm">{entry.org}</p>}
                                            {entry.text && <p className="mt-3 text-cyber-text text-sm leading-relaxed">{entry.text}</p>}
                                            {entry.points && (
                                                <ul className="mt-3 space-y-3 text-cyber-text text-sm leading-relaxed">
                                                    {entry.points.map((point) => <li key={point}>{point}</li>)}
                                                </ul>
                                            )}
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    ))}

                    {/* Selected projects */}
                    <div>
                        <SectionHeading
                            title="Selected projects"
                            action={<Link to="/projects"><CyberButton variant="ghost">Other projects</CyberButton></Link>}
                        />
                        <div className="space-y-12">
                            {aboutProjects.map((project) => <ProjectEntry key={project.id} project={project} points={2} />)}
                        </div>
                    </div>

                    <div>
                        <SectionHeading title="Certificates and courses" />
                        <ul className="space-y-3 text-sm text-cyber-text">
                                {about.certificates.map((c) => (
                                    <li key={c.name}><span className="text-white">{c.name}</span>, {c.issuer} ({c.when})</li>
                                ))}
                            </ul>
                    </div>
                </div>
        </PageShell>
    );
};

export default AboutMe;
