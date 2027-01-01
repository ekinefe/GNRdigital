import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, User } from 'lucide-react';
import CyberButton from '@/shared/ui/CyberButton';
import PageShell from '@/shared/layout/PageShell';
import AsciiDonut from '@/shared/animations/AsciiDonut';
import { about } from '@/shared/content/about';
import { profile } from '@/shared/config/profile';
import WarsawClock from './WarsawClock';
import ProjectSlider from './ProjectSlider';
import SkillsStrip from './SkillsStrip';
import HomeResults from './HomeResults';
import HomeContact from './HomeContact';
import { useProjects } from '@/shared/content/useProjects';
import { useDocumentMeta } from '@/shared/hooks/useDocumentMeta';

const Home = () => {
    useDocumentMeta({ description: `Ekin Efe Gungor - CS student and junior full-stack developer in ${profile.location.city}: web apps in React, TypeScript and Laravel, small tools in Python, and embedded C++.${profile.availability.open ? ` ${profile.availability.text}.` : ''}` });
    const { featuredProjects } = useProjects();
    return (
        <PageShell>
            <section className="grid lg:grid-cols-[minmax(0,1fr)_auto] gap-12 items-center pt-16 md:pt-24 pb-12">
                <div>
                    <h1 className="flex gap-[0.4em] text-5xl md:text-6xl xl:text-7xl font-bold text-white tracking-tighter leading-none"><span aria-hidden="true" className="text-cyber-pink">&gt;</span><span>{about.name}</span></h1>
                    <p className="mt-5 text-xl md:text-2xl text-white">Junior full-stack developer</p>
                    <p className="mt-6 max-w-xl text-base md:text-lg leading-relaxed text-cyber-text">
                        I build web apps with Laravel, React and TypeScript, and small tools that remove manual steps. I am a web developer intern and a final-year Computer Science student (AI and Data Science), looking for a team to learn from and ship with.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-4">
                        <Link to="/contact"><CyberButton variant="primary" icon={Mail}>Get in touch</CyberButton></Link>
                        <Link to="/about"><CyberButton variant="secondary" icon={User}>About me</CyberButton></Link>
                        <Link to="/projects"><CyberButton variant="ghost">All projects</CyberButton></Link>
                    </div>
                    <p className="mt-8 text-sm text-cyber-muted">
                        {profile.availability.open && `${profile.availability.text}. `}I live in {profile.location.city}, {profile.location.countryName}, where it is now <WarsawClock />.
                    </p>
                </div>
                <AsciiDonut className="hidden lg:block" size="text-[12px] xl:text-[15px] 2xl:text-[17px]" />
            </section>

            {featuredProjects.length > 0 && <ProjectSlider projects={featuredProjects} />}
            <HomeResults />
            <SkillsStrip />
            <HomeContact />
        </PageShell>
    );
};

export default Home;
