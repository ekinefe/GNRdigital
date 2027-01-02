import React from 'react'
import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import AdminMailingList from './AdminMailingList'

const reply = (status, body = {}) => new Response(JSON.stringify(body), { status })
const ada = { id: 1, name: 'Ada', email: 'ada@example.com', wording: 'You may email me.', createdAt: 1_798_804_800, until: 1_830_340_800 }
afterEach(() => vi.restoreAllMocks())

describe('AdminMailingList', () => {
  it('lists who agreed, to what and until when, and removes one after asking', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(reply(200, { consents: [ada] }))
      .mockResolvedValueOnce(reply(200, { ok: true }))
      .mockResolvedValueOnce(reply(200, { consents: [] }))
    render(<AdminMailingList />)
    expect(await screen.findByRole('link', { name: ada.email })).toHaveAttribute('href', `mailto:${ada.email}`)
    expect(screen.getByText(/Agreed on 1 Jan 2027, until 1 Jan 2028: “You may email me.”/)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: `Remove ${ada.email}` }))
    expect(fetchMock).toHaveBeenCalledTimes(1)
    fireEvent.click(screen.getByRole('button', { name: 'Yes, remove' }))
    expect(await screen.findByText(/Nobody yet/)).toBeInTheDocument()
    expect(fetchMock.mock.calls[1][0]).toBe('/api/admin/consents/1')
    expect(JSON.parse(fetchMock.mock.calls[1][1].body)).toEqual({ action: 'delete' })
  })
  it('says when the list cannot be loaded', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(reply(503))
    render(<AdminMailingList />)
    expect(await screen.findByRole('alert')).toHaveTextContent(/Could not load the list/)
  })
})
