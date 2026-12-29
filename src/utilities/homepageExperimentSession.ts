const SESSION_STORAGE_KEY = 'homepage-experiment-session-id';

export async function getHomepageExperimentSessionId(
  apiBaseUrl: string,
  storage: Pick<Storage, 'getItem' | 'setItem'> = window.localStorage,
  fetcher: typeof fetch = fetch
): Promise<string> {
  const apiOrigin = new URL(apiBaseUrl, window.location.origin).origin;
  const experimentUrl = new URL('/api/experiments', apiOrigin);
  experimentUrl.searchParams.set('page', 'homepage');

  const existingSessionId = storage.getItem(SESSION_STORAGE_KEY);
  if (existingSessionId) {
    experimentUrl.searchParams.set('userId', existingSessionId);
  }

  const response = await fetcher(experimentUrl);
  if (!response.ok) {
    throw new Error(`Homepage experiment request failed with status ${response.status}`);
  }

  const result: unknown = await response.json();
  if (
    typeof result !== 'object' ||
    result === null ||
    !('sessionId' in result) ||
    typeof result.sessionId !== 'string' ||
    result.sessionId.length === 0
  ) {
    throw new Error('Homepage experiment response did not include a sessionId');
  }

  storage.setItem(SESSION_STORAGE_KEY, result.sessionId);
  return result.sessionId;
}
