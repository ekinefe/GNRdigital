import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import SectionHeading from './SectionHeading'

describe('SectionHeading', () => {
    it('shows the title as written, with its action', () => {
        render(<SectionHeading id="x" title="Selected projects" action={<a href="/projects">All</a>} />)
        const h = screen.getByRole('heading', { level: 2, name: 'Selected projects' })
        expect(h).toHaveAttribute('id', 'x')
        expect(screen.getByRole('link', { name: 'All' })).toBeInTheDocument()
    })
})
