import { readFileSync, existsSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import { projects } from './projects'
import { projectDetails } from './projectDetails'

const routes = [...readFileSync('src/app/App.jsx', 'utf8').matchAll(/path="([^"]+)"/g)].map((m) => m[1])

describe('launch content', () => {
    it('every project link resolves: case studies are routes, screenshots exist, live URLs are https', () => {
        for (const p of projects) {
            if (p.caseStudy) expect(routes).toContain(p.caseStudy)
            if (p.image) {
                expect(existsSync(`public${p.image}`)).toBe(true)
                expect(p.imageAlt).toBeTruthy()
            }
            if (p.cover) expect(existsSync(`public${p.cover}`)).toBe(true)
            if (p.logo) {
                expect(p.logo.still, `${p.id} needs a still logo for reduced effects`).toBeTruthy()
                for (const file of Object.values(p.logo)) expect(existsSync(`public${file}`)).toBe(true)
            }
            if (p.url) expect(p.url).toMatch(/^https:\/\//)
        }
    })
    it('every project has a unique id, tech, and a public repo URL or none', () => {
        expect(new Set(projects.map((p) => p.id)).size).toBe(projects.length)
        for (const p of projects) {
            expect(p.tech.length).toBeGreaterThan(0)
            expect(p.repo === null || /^https:\/\/github\.com\/ekinefe\//.test(p.repo)).toBe(true)
        }
    })
})

describe('projects', () => {
    it('uses known statuses, unique ids, and gives a live tool a url', async () => {
        const { projects, toolProjects } = await import('./projects')
        const all = [...projects, ...toolProjects]
        expect(new Set(all.map((p) => p.id)).size).toBe(all.length)
        for (const p of all) expect(['live', 'soon', 'paused']).toContain(p.status)
        for (const p of toolProjects) if (p.status === 'live') expect(p.url, p.id).toMatch(/^https:\/\//)
    })
})

describe('project pages', () => {
    it('every built-in project has a longer story of its own, with pictures that exist', () => {
        expect(Object.keys(projectDetails).sort()).toEqual(projects.map((p) => p.id).sort())
        for (const p of projects) {
            const { lead, facts, sections } = projectDetails[p.id]
            const story = JSON.stringify([lead, sections])
            expect(facts.length, p.id).toBeLessThanOrEqual(4)
            expect(sections.length, p.id).toBeGreaterThanOrEqual(3)
            expect(story.length, `${p.id}: the page must say more than the card`).toBeGreaterThan(2 * [p.summary, ...p.points].join('').length)
            for (const line of [p.summary, ...p.points]) expect(story, p.id).not.toContain(line)
            for (const { figure } of sections) {
                if (!figure) continue
                expect(existsSync(`public${figure.src}`), figure.src).toBe(true)
                expect(figure.alt && figure.caption && figure.width && figure.height, figure.src).toBeTruthy()
            }
        }
    })
})

describe('matches the CV (Ekin_Efe_Gungor_CV.tex is the source of truth)', () => {
    const text = ['src/shared/content/about.js', 'src/shared/content/projects.js', 'src/shared/content/projectDetails.js', 'src/shared/config/profile.js']
        .map((f) => readFileSync(f, 'utf8')).join('\n')

    it('has none of the outdated or overstated claims', () => {
        for (const old of ['40 Jira', 'about 60', '5 client projects', 'Istanbul', 'Endless Abroad', '9.9 MB',
            'Built an employee onboarding', 'AI blog CMS', 'team of 3', '18336a20a', 'plannedlost.gnrdigital',
            '65+', '85+', 'bakery', '0.313', '92 KB']) {
            expect(text, old).not.toContain(old)
        }
    })

    it('has the internship numbers (counted 2027-01-01; the CV rounds them down to 80+), and the current ones for Planned Lost (counted 2026-12-31, newer than the CV)', async () => {
        const { about } = await import('./about')
        const intern = about.log.find((g) => g.key === 'professional').entries[0]
        expect(intern.points.join(' ')).toMatch(/10\+ projects in a 6-person IT team: 88 pull requests and 86 Jira tickets/)
        expect(about.results.map((r) => `${r.after} ${r.what}`)).toEqual(['740+ pull requests', '86 Jira tickets', '20+ projects'])
        const planned = projects.find((p) => p.id === 'planned-lost')
        expect(planned.points.join(' ')).toMatch(/1,000\+ commits, 390\+ merged pull requests and 2,200\+ automated tests/)
    })
})
