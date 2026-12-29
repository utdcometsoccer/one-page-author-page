export async function fetchLocalizedResource(
  url: string,
  locale: string,
  init?: RequestInit,
  fetcher: typeof fetch = fetch
): Promise<Response> {
  const expectedLanguage = locale.split('-')[0].toLowerCase();
  const headers = new Headers(init?.headers);
  headers.set('Accept-Language', locale);

  const response = await fetcher(url, { ...init, headers });
  const contentLanguage = response.headers.get('Content-Language');

  if (contentLanguage) {
    const responseLanguages = contentLanguage
      .split(',')
      .map(languageTag => languageTag.trim().split('-')[0].toLowerCase());

    if (
      responseLanguages.some(language => !language || language !== expectedLanguage)
    ) {
      throw new Error(
        `Localized response language "${contentLanguage}" does not match requested locale "${locale}".`
      );
    }
  }

  return response;
}
