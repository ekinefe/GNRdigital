import React from 'react';
import { Link } from 'react-router-dom';
import { statusNote } from './projectStatus';

// A project in a small box: name, one sentence, its main tech and a clear way to its own page. The whole box is the link.
const ProjectTile = ({ project }) => {
    const note = statusNote(project);
    return (
        <li className="relative flex flex-col p-6 bg-cyber-panel border border-transparent hover:border-cyber-pink transition-colors duration-fast">
            <h3 className="text-xl font-bold text-white">
                <Link to={`/projects/${project.id}`} className="after:absolute after:inset-0 focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-cyber-cyan">{project.name}</Link>
            </h3>
            {note && <p className="mt-1 text-sm text-cyber-beta">{note}</p>}
            <p className="mt-3 text-base leading-relaxed text-cyber-text">{project.summary}</p>
            <p className="mt-3 mb-5 text-sm text-cyber-muted">{project.tech.slice(0, 3).join(', ')}</p>
            <span aria-hidden="true" className="mt-auto text-base font-bold text-cyber-pink">See details</span>
        </li>
    );
};

export default ProjectTile;
