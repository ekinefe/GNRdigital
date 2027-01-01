import React from 'react'
import { describe, it, expect, afterEach } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ProjectEntry from './ProjectEntry'
import { projects } from '@/shared/content/projects'
import { setReduceEffects } from '@/shared/config/effects'

const show = (id) => render(<MemoryRouter><ProjectEntry project={projects.find((p) => p.id === id)} detailed /></MemoryRouter>)

describe('ProjectEntry repo label', () => {
    it('says Private repo for a live project whose repo is private (Transcripter)', () => {
        show('transcripter')
        expect(screen.getByText('Private repo')).toBeInTheDocument()
    })

    it('shows no repo label for something that is not code (Home Lab)', () => {
        show('home-lab')
        expect(screen.queryByText('Private repo')).toBeNull()
        expect(screen.queryByRole('link', { name: /source code/i })).toBeNull()
    })
})

describe('ProjectEntry screenshot', () => {
    it('puts the screenshot beside the points on wide screens (Planned Lost)', () => {
        show('planned-lost')
        const img = screen.getByRole('img')
        expect(img).toHaveAttribute('src', '/projects/planned-lost.webp')
        expect(img.parentElement.className).toMatch(/lg:grid-cols-\[3fr_2fr\]/)
    })

    it('keeps the plain single-column card without a screenshot (Transcripter)', () => {
        show('transcripter')
        expect(screen.queryByRole('img')).toBeNull()
        expect(document.querySelector('[class*="lg:grid-cols"]')).toBeNull()
    })
})

describe('ProjectEntry summary', () => {
    it('says what the project is on the detailed card', () => {
        show('wek-practice')
        expect(screen.getByText(/unofficial practice app for the WEK English exam/)).toBeInTheDocument()
    })
})

describe('ProjectEntry small animated logo (ALLOY)', () => {
    afterEach(() => act(() => setReduceEffects(false)))

    it('shows the animated logo, and the still one when effects are reduced', () => {
        show('alloy')
        const logo = document.querySelector('img')
        expect(logo).toHaveAttribute('src', '/projects/alloy-loader.svg')
        expect(logo).toHaveAttribute('width', '96')
        act(() => setReduceEffects(true))
        expect(document.querySelector('img')).toHaveAttribute('src', '/projects/alloy.webp')
    })
})
