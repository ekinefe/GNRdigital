// What a link shows when it is pasted into LinkedIn, WhatsApp or a search result. Those readers do not run JavaScript,
// so the build writes one HTML file per page with its own title, description and picture (vite.config.js).
// Each file is the same app as index.html: only the tags in the head differ.
// Relative imports on purpose: vite.config.js and the OG image script load this file, and have no '@' alias.
import { brand } from './brand.js';
import { projects, toolProjects } from '../content/projects.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const ogImagePath = (id) => `/og/${id}.png`;

// path -> what its head says. The titles match the ones the pages set with useDocumentMeta.
export const sharePages = [
    { path: '/about', title: 'About', description: 'Who Ekin Efe Gungor is: work, projects, skills and education.' },
    { path: '/projects', title: 'Projects', description: 'Things I have built: what they do, where they stand and the tech behind them.' },
    { path: '/contact', title: 'Contact', description: 'How to get in touch.' },
    ...[...projects, ...toolProjects].map((p) => ({
        path: `/projects/${p.id}`, title: p.name, description: p.summary, image: ogImagePath(p.id), imageAlt: `${p.name}: ${p.summary}`,
    })),
];

// index.html with the head of one page. Throws when a tag is missing, so a change to index.html cannot break this silently.
export function shareHtml(html, page, base = brand.publicUrl) {
    const set = (out, pattern, value) => {
        if (!pattern.test(out)) throw new Error(`share pages: ${pattern} not found in index.html`);
        return out.replace(pattern, (_, open, close) => open + esc(value) + close);
    };
    const title = `${page.title} · ${brand.name}`;
    let out = set(html, /(<title>)[^<]*(<\/title>)/, title);
    out = set(out, /(<meta name="description" content=")[^"]*(")/, page.description);
    out = set(out, /(<meta property="og:title" content=")[^"]*(")/, title);
    out = set(out, /(<meta property="og:description" content=")[^"]*(")/, page.description);
    if (page.image) {
        out = set(out, /(<meta property="og:image" content=")[^"]*(")/, base + page.image);
        out = set(out, /(<meta property="og:image:alt" content=")[^"]*(")/, page.imageAlt);
        out = set(out, /(<meta name="twitter:image" content=")[^"]*(")/, base + page.image);
    }
    const url = esc(base + page.path);
    return out.replace('</head>', `  <meta property="og:url" content="${url}" />\n  <link rel="canonical" href="${url}" />\n</head>`);
}
