import { existsSync, readFileSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import { sharePages, shareHtml } from './sharePages'
import { projects, toolProjects } from '../content/projects'

const index = readFileSync('index.html', 'utf8')
const content = (html, tag) => html.match(new RegExp(`<meta (?:name|property)="${tag}" content="([^"]*)"`))?.[1]

describe('pages for shared links', () => {
    it('every project has its own page and a 1200x630 picture (node scripts/og/make-project-og.mjs)', () => {
        for (const { id } of [...projects, ...toolProjects]) {
            const page = sharePages.find((p) => p.path === `/projects/${id}`)
            expect(existsSync(`public${page.image}`), page.image).toBe(true)
            const png = readFileSync(`public${page.image}`)
            expect([png.readUInt32BE(16), png.readUInt32BE(20)], page.image).toEqual([1200, 630])
        }
    })
    it('puts the title, text, picture and address of the page in the head, escaped', () => {
        const html = shareHtml(index, { path: '/projects/x', title: 'A & "B"', description: 'Some <text>', image: '/og/x.png', imageAlt: 'X' }, 'https://example.test')
        expect(html).toContain('<title>A &amp; &quot;B&quot; · GNRdigital</title>')
        expect(content(html, 'og:title')).toBe('A &amp; &quot;B&quot; · GNRdigital')
        expect(content(html, 'description')).toBe('Some &lt;text&gt;')
        expect(content(html, 'og:image')).toBe('https://example.test/og/x.png')
        expect(content(html, 'twitter:image')).toBe('https://example.test/og/x.png')
        expect(content(html, 'og:url')).toBe('https://example.test/projects/x')
        expect(html).toContain('<link rel="canonical" href="https://example.test/projects/x" />')
        expect(html).toContain('<div id="root"></div>')
    })
    it('fails loudly when index.html loses a tag it needs', () => {
        expect(() => shareHtml('<html></html>', sharePages[0])).toThrow(/not found/)
    })
})
