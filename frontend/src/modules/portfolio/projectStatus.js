// What to say about a project's status. A live project needs no label: only what does not work today is marked.
const NOTES = { soon: 'Coming soon', paused: 'On hold' };
export const statusNote = (project) => (project.status === 'live' ? null : NOTES[project.status] ?? NOTES.soon);

// Whether to say "Private repo" for a project with no public repo. Not for a project with no repo at all
// (`noRepo: true`, e.g. the home lab or a local-only project): there is no repo to be private.
export const showPrivateRepo = (project) => !project.repo && !project.noRepo;
