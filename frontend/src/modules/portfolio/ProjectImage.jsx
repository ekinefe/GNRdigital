import React from 'react';
import { useReducedEffects } from '@/shared/config/effects';

// A project's picture. With `imageMotion` the animated version is shown, unless the visitor (or their system) reduces effects.
const ProjectImage = ({ project, className = '', ...props }) => {
    const reduced = useReducedEffects();
    const src = project.imageMotion && !reduced ? project.imageMotion : project.image;
    return <img src={src} alt={project.imageAlt} width="1280" height="720" className={`w-full h-auto border border-cyber-border ${className}`} {...props} />;
};

export default ProjectImage;
