import React from 'react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import ProjectSlider, { SLIDE_MS } from './ProjectSlider'
import { projects } from '@/shared/content/projects'
import { setReduceEffects } from '@/shared/config/effects'

const four = projects.slice(0, 4)
const STEP = 400
let moves

// jsdom has no layout: give the cards a width, and keep what the row was asked to scroll to.
const show = (list = four) => {
    render(<MemoryRouter><ProjectSlider projects={list} /></MemoryRouter>)
    const row = screen.getByTestId('project-row')
    ;[...row.children].forEach((li, i) => Object.defineProperty(li, 'offsetLeft', { value: i * STEP }))
    row.scrollTo = ({ left, behavior }) => { row.scrollLeft = left; if (behavior === 'smooth') moves.push(left / STEP) }
    return row
}
const wait = (ms) => act(() => vi.advanceTimersByTime(ms))

beforeEach(() => { moves = []; vi.useFakeTimers() })
afterEach(() => { act(() => setReduceEffects(false)); vi.useRealTimers() })

describe('ProjectSlider', () => {
    it('moves one card every few seconds and starts over after the last one', () => {
        show()
        wait(SLIDE_MS * 5)
        expect(moves).toEqual([1, 2, 3, 4, 1])
    })
    it('waits while the mouse is on the row, and goes on after it leaves', () => {
        const row = show()
        fireEvent.mouseEnter(row)
        wait(SLIDE_MS * 3)
        expect(moves).toEqual([])
        fireEvent.mouseLeave(row)
        wait(SLIDE_MS)
        expect(moves).toEqual([1])
    })
    it('waits while a card has the keyboard focus', () => {
        show()
        act(() => screen.getByRole('link', { name: four[0].name }).focus())
        wait(SLIDE_MS * 2)
        expect(moves).toEqual([])
    })
    it('stops with the pause button, and can be moved by hand in both directions', () => {
        show()
        fireEvent.click(screen.getByRole('button', { name: 'Stop the moving row' }))
        wait(SLIDE_MS * 2)
        expect(moves).toEqual([])
        fireEvent.click(screen.getByRole('button', { name: 'Previous project' }))
        fireEvent.click(screen.getByRole('button', { name: 'Next project' }))
        expect(moves).toEqual([3, 4])
    })
    it('does not move by itself with reduced effects, or when all cards fit', () => {
        act(() => setReduceEffects(true))
        show()
        wait(SLIDE_MS * 2)
        expect(screen.queryByRole('button', { name: /moving row/ })).toBeNull()
        cleanup()
        act(() => setReduceEffects(false))
        show(four.slice(0, 3))
        wait(SLIDE_MS * 2)
        expect(moves).toEqual([])
    })
    it('offers each project once to screen readers, with a link to its page', () => {
        show()
        expect(screen.getAllByRole('link').map((a) => a.getAttribute('href'))).toEqual(four.map((p) => `/projects/${p.id}`))
    })
})
