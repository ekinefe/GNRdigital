import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Projects from './Projects'
import { projects } from '@/shared/content/projects'

globalThis.IntersectionObserver ??= class { observe() {} unobserve() {} disconnect() {} }

describe('Projects page', () => {
    it('links every project to its page, the selected ones first', () => {
        render(<MemoryRouter><Projects /></MemoryRouter>)
        const order = [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)].map((p) => `/projects/${p.id}`)
        const links = screen.getAllByRole('link').map((a) => a.getAttribute('href')).filter((h) => order.includes(h))
        expect(links).toEqual(order)
    })

    it('lists the separate tools with their status and no dead links', () => {
        render(<MemoryRouter><Projects /></MemoryRouter>)
        expect(screen.getByText('Brandbook Maker')).toBeInTheDocument()
        expect(screen.getByText('CV Maker')).toBeInTheDocument()
        expect(screen.getAllByText('Coming soon').length).toBeGreaterThanOrEqual(2)
        // a tool with no address yet must not offer a "Live site" link
        const links = screen.queryAllByRole('link', { name: /live site/i })
        for (const a of links) expect(a.getAttribute('href')).toMatch(/^https:/)
    })
})
