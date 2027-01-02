import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import Home from './Home'
import { profile } from '@/shared/config/profile'
import { about } from '@/shared/content/about'
import { featuredProjects, projects } from '@/shared/content/projects'

const wrap = () => render(<MemoryRouter><Home /></MemoryRouter>)

describe('Home hero', () => {
    it('has a primary contact call to action', () => {
        wrap()
        for (const link of screen.getAllByRole('link', { name: /get in touch/i })) expect(link).toHaveAttribute('href', '/contact')
        expect(screen.getByRole('link', { name: 'All projects' })).toHaveAttribute('href', '/projects')
    })
    it('puts the pink ">" before my name, for the eye only', () => {
        wrap()
        const name = screen.getByRole('heading', { level: 1, name: about.name })
        expect(name).toHaveTextContent(`>${about.name}`)
    })
    it('says what I do and links to the About page', () => {
        wrap()
        expect(screen.getByText('Junior full-stack developer')).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'About me' })).toHaveAttribute('href', '/about')
    })
    it('shows availability and the local time of the owner', () => {
        wrap()
        expect(screen.getByText(new RegExp(profile.availability.text, 'i'), { selector: 'p.mt-8' })).toBeInTheDocument()
        expect(document.querySelector('time')?.textContent).toMatch(/^\d{2}:\d{2}$/)
    })
    it('shows the featured project cards and nothing with the old GNRHUB name', () => {
        wrap()
        for (const p of featuredProjects) expect(screen.getByRole('link', { name: p.name })).toHaveAttribute('href', `/projects/${p.id}`)
        expect(screen.queryByText(/GNRHUB/i)).not.toBeInTheDocument()
    })
})

describe('Home below the hero', () => {
    it('says every result from the data file', () => {
        wrap()
        const list = screen.getByRole('region', { name: /results so far/i })
        for (const { after, what } of about.results) {
            expect(list).toHaveTextContent(`${after} ${what}`)
        }
    })

    it('ends with a contact call to action', () => {
        wrap()
        expect(screen.getByRole('heading', { name: /looking for a full-stack developer/i })).toBeInTheDocument()
    })

    it('counts the internship and my own projects together, and never less than what is listed', () => {
        wrap()
        expect(screen.getByRole('region', { name: /results so far/i })).toHaveTextContent('At work and in my own projects so far: 740+ pull requests, 520+ tickets and 20+ projects.')
        const intern = about.log.find((g) => g.key === 'professional').entries[0].points.join(' ')
        expect(intern).toContain('86 Jira tickets')
        const finished = projects.filter((p) => p.status !== 'soon').length
        expect(10 + finished).toBeGreaterThanOrEqual(parseInt(about.results.find((r) => r.what === 'projects').after, 10))
    })
})
