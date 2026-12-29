import { describe, expect, it, vi } from 'vitest'
import { getHomepageExperimentSessionId } from '../src/utilities/homepageExperimentSession'

describe('getHomepageExperimentSessionId', () => {
  it('requests a new homepage assignment and persists the generated session ID', async () => {
    const storage = {
      getItem: vi.fn().mockReturnValue(null),
      setItem: vi.fn(),
    }
    const fetcher = vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue({ sessionId: 'generated-id', variant: 'featured-book-hero' }),
    })

    await expect(getHomepageExperimentSessionId('https://api.example.com/api/GetAuthorData', storage, fetcher))
      .resolves.toBe('generated-id')

    const requestUrl = new URL(fetcher.mock.calls[0][0])
    expect(requestUrl.pathname).toBe('/api/experiments')
    expect(requestUrl.searchParams.get('page')).toBe('homepage')
    expect(requestUrl.searchParams.has('userId')).toBe(false)
    expect(storage.setItem).toHaveBeenCalledWith('homepage-experiment-session-id', 'generated-id')
  })

  it('reuses the persisted ID as userId for stable experiment bucketing', async () => {
    const storage = {
      getItem: vi.fn().mockReturnValue('existing-id'),
      setItem: vi.fn(),
    }
    const fetcher = vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue({ sessionId: 'existing-id' }),
    })

    await expect(getHomepageExperimentSessionId('https://api.example.com', storage, fetcher))
      .resolves.toBe('existing-id')

    const requestUrl = new URL(fetcher.mock.calls[0][0])
    expect(requestUrl.searchParams.get('userId')).toBe('existing-id')
  })
})
