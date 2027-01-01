import React from 'react';
import { twMerge } from 'tailwind-merge';
import { useReducedEffects } from '@/shared/config/effects';

// A project's small logo. The animated version is shown unless the visitor (or their system) reduces effects.
// Decorative: the project name is always next to it, so the alt text is empty.
const ProjectLogo = ({ logo, className = '' }) => {
    const reduced = useReducedEffects();
    return <img src={logo.motion && !reduced ? logo.motion : logo.still} alt="" width="96" height="96" className={twMerge('w-16 h-16 sm:w-24 sm:h-24 shrink-0', className)} />;
};

export default ProjectLogo;
