import React from 'react'
import { describe, it, expect, afterEach } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ProjectEntry from './ProjectEntry'
import { projects } from '@/shared/content/projects'
import { setReduceEffects } from '@/shared/config/effects'

const show = (id) => render(<MemoryRouter><ProjectEntry project={projects.find((p) => p.id === id)} /></MemoryRouter>)

describe('ProjectEntry', () => {
    it('says what the project is and has a button to its own page', () => {
        show('planned-lost')
        expect(screen.getByText(/walking-route planner for European cities/)).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'See details of Planned Lost' })).toHaveAttribute('href', '/projects/planned-lost')
        expect(screen.getByRole('link', { name: /live site/i })).toHaveAttribute('target', '_blank')
    })
    it('puts the screenshot beside the text on wide screens, and uses one column without one', () => {
        const { unmount } = show('planned-lost')
        expect(screen.getByRole('img')).toHaveAttribute('src', '/projects/planned-lost.webp')
        expect(document.querySelector('article').className).toMatch(/lg:grid-cols-2/)
        unmount()
        show('transcripter')
        expect(screen.queryByRole('img')).toBeNull()
        expect(document.querySelector('article').className).not.toMatch(/lg:grid-cols-2/)
    })
    it('offers source code only when the repo is public', () => {
        const { unmount } = show('ticket-manager')
        expect(screen.getByRole('link', { name: /source code/i })).toBeInTheDocument()
        unmount()
        show('transcripter')
        expect(screen.queryByRole('link', { name: /source code/i })).toBeNull()
    })
})

describe('ProjectEntry small animated logo (ALLOY)', () => {
    afterEach(() => act(() => setReduceEffects(false)))

    it('shows the animated logo, and the still one when effects are reduced', () => {
        show('alloy')
        const logo = () => document.querySelector('img[src*="/alloy-loader"], img[src$="/alloy.webp"]')
        expect(logo()).toHaveAttribute('src', '/projects/alloy-loader.svg')
        act(() => setReduceEffects(true))
        expect(logo()).toHaveAttribute('src', '/projects/alloy.webp')
    })
})
