import React from 'react';

// What a form does with the data, said where it is typed in (GDPR art. 13); the Privacy page has the rest.
// Answering a message needs no consent, so there is no box to tick. The link opens a new tab so nothing typed is lost.
const DataNote = ({ children }) => (
    <p className="font-mono text-sm leading-relaxed text-cyber-text">
        <strong className="text-white">Your data.</strong> {children} You can ask me to show, correct or delete it at any time. How, and the rest, is on the{' '}
        <a href="/privacy" target="_blank" rel="noreferrer" className="text-cyber-pink underline underline-offset-4 hover:text-white">privacy page</a>.
    </p>
);

export default DataNote;
