import React from 'react'
import { describe, it, expect, vi, afterEach } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import CountUp, { COUNT_MS } from './CountUp'
import { setReduceEffects } from '@/shared/config/effects'

let enter
const observe = () => vi.stubGlobal('IntersectionObserver', class { constructor(cb) { enter = () => cb([{ isIntersecting: true }]) } observe() {} disconnect() {} })
afterEach(() => { act(() => setReduceEffects(false)); vi.unstubAllGlobals(); vi.useRealTimers() })

describe('CountUp', () => {
    it('waits at 00+ until it is on screen, then counts up to the value and stays there', () => {
        vi.useFakeTimers()
        observe()
        render(<CountUp value="80+" />)
        act(() => vi.advanceTimersByTime(COUNT_MS))
        expect(screen.getByText('00+')).toBeInTheDocument()
        act(() => enter())
        act(() => vi.advanceTimersByTime(COUNT_MS / 4))
        expect(Number(document.body.textContent.replace('+', ''))).toBeGreaterThan(0)
        expect(Number(document.body.textContent.replace('+', ''))).toBeLessThan(80)
        act(() => vi.advanceTimersByTime(COUNT_MS))
        expect(screen.getByText('80+')).toBeInTheDocument()
    })
    it('shows the value at once with reduced effects', () => {
        observe()
        act(() => setReduceEffects(true))
        render(<CountUp value="80+" />)
        expect(screen.getByText('80+')).toBeInTheDocument()
    })
})
