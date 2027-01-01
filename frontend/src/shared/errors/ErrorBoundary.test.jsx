import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import ErrorBoundary from './ErrorBoundary'

function Boom() {
    throw new Error('render exploded')
}

describe('ErrorBoundary', () => {
    beforeEach(() => vi.spyOn(console, 'error').mockImplementation(() => {}))
    afterEach(() => vi.restoreAllMocks())

    it('shows the 500 page when a child throws', () => {
        render(
            <MemoryRouter>
                <ErrorBoundary><Boom /></ErrorBoundary>
            </MemoryRouter>
        )
        expect(screen.getByText(/Something went wrong/)).toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'Reload the page' })).toBeInTheDocument()
    })

    it('renders children when nothing throws', () => {
        render(
            <MemoryRouter>
                <ErrorBoundary><p>all good</p></ErrorBoundary>
            </MemoryRouter>
        )
        expect(screen.getByText('all good')).toBeInTheDocument()
    })
})
