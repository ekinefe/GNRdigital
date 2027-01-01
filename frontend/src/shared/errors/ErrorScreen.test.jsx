import { render, screen, fireEvent, act } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import ErrorScreen from './ErrorScreen'

describe('ErrorScreen', () => {
    it('renders the code, heading, text and actions', () => {
        render(<ErrorScreen code="404" heading="Lost" text="Try the home page." actions={<button>Home</button>} />)
        expect(screen.getByText('404')).toBeInTheDocument()
        expect(screen.getByText('Lost')).toBeInTheDocument()
        expect(screen.getByText('Try the home page.')).toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'Home' })).toBeInTheDocument()
    })

    it('counts down and retries', () => {
        vi.useFakeTimers()
        const onRetry = vi.fn()
        render(<ErrorScreen code="500" heading="x" autoRetry={{ seconds: 3, onRetry }} />)
        expect(screen.getByRole('status')).toHaveTextContent('3 seconds')
        act(() => { vi.advanceTimersByTime(3100) })
        expect(onRetry).toHaveBeenCalledTimes(1)
        vi.useRealTimers()
    })

    it('cancels the auto-retry on interaction', () => {
        vi.useFakeTimers()
        const onRetry = vi.fn()
        render(<ErrorScreen code="500" heading="x" autoRetry={{ seconds: 3, onRetry }} />)
        act(() => { vi.advanceTimersByTime(1100) })
        fireEvent.keyDown(window, { key: 'a' })
        act(() => { vi.advanceTimersByTime(5000) })
        expect(onRetry).not.toHaveBeenCalled()
        expect(screen.queryByRole('status')).toBeNull()
        vi.useRealTimers()
    })
})
