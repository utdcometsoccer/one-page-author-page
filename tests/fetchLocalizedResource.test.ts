import { describe, expect, it, vi } from 'vitest';
import { fetchLocalizedResource } from '../src/utilities/fetchLocalizedResource';

describe('fetchLocalizedResource', () => {
  it('sends the requested locale and accepts a matching response language', async () => {
    const fetcher = vi.fn().mockResolvedValue(
      new Response('{}', { headers: { 'Content-Language': 'de-DE' } })
    );

    await fetchLocalizedResource(
      '/author-data',
      'de-de',
      { headers: { 'X-Session-Id': 'experiment-session' } },
      fetcher
    );

    expect(fetcher).toHaveBeenCalledWith('/author-data', {
      headers: new Headers({
        'Accept-Language': 'de-de',
        'X-Session-Id': 'experiment-session',
      }),
    });
  });

  it('rejects a response advertised in a different language', async () => {
    const fetcher = vi.fn().mockResolvedValue(
      new Response('{}', { headers: { 'Content-Language': 'es-MX' } })
    );

    await expect(
      fetchLocalizedResource('/author-data', 'de-de', undefined, fetcher)
    ).rejects.toThrow('does not match requested locale "de-de"');
  });

  it('rejects responses advertised in multiple languages', async () => {
    const fetcher = vi.fn().mockResolvedValue(
      new Response('{}', { headers: { 'Content-Language': 'de, es' } })
    );

    await expect(
      fetchLocalizedResource('/author-data', 'de-de', undefined, fetcher)
    ).rejects.toThrow('does not match requested locale "de-de"');
  });

  it('allows responses without a Content-Language header', async () => {
    const fetcher = vi.fn().mockResolvedValue(new Response('{}'));

    await expect(
      fetchLocalizedResource('/author-data', 'es-mx', undefined, fetcher)
    ).resolves.toBeInstanceOf(Response);
  });
});
