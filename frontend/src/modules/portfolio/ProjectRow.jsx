import React from 'react';
import { Link } from 'react-router-dom';
import { STATUS } from './projectStatus';

// A project in one short row: name, status, one sentence and its main tech. The whole story is on its own page.
const ProjectRow = ({ project }) => {
    const status = STATUS[project.status] ?? STATUS.soon;
    return (
        <li className="py-5 border-t border-cyber-border/40 font-mono text-sm">
            <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1">
                <Link to={`/projects/${project.id}`} className="inline-flex items-center min-h-10 text-lg font-bold text-white hover:text-cyber-pink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyber-cyan">{project.name}</Link>
                <span className={`px-2 py-0.5 border rounded text-xs ${status.className}`}>{status.label}</span>
            </h3>
            <p className="text-cyber-text leading-relaxed max-w-2xl">{project.summary}</p>
            <p className="mt-2 text-xs text-cyber-muted">{project.kind} · {project.tech.slice(0, 3).join(', ')}</p>
        </li>
    );
};

export default ProjectRow;
