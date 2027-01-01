import React from 'react';
import { Link } from 'react-router-dom';
import { statusNote } from './projectStatus';

// A project in one short row: name, one sentence and its main tech. The whole story is on its own page.
const ProjectRow = ({ project }) => {
    const note = statusNote(project);
    return (
        <li className="py-5 border-t border-cyber-border/60 text-sm">
            <h3>
                <Link to={`/projects/${project.id}`} className="inline-flex items-center min-h-10 text-lg font-bold text-white hover:text-cyber-pink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyber-cyan">{project.name}</Link>
            </h3>
            <p className="text-cyber-text leading-relaxed max-w-2xl">{project.summary}</p>
            <p className="mt-2 text-cyber-muted">{note && `${note}. `}{project.tech.slice(0, 3).join(', ')}</p>
        </li>
    );
};

export default ProjectRow;
