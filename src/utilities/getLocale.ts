export function getLocale(): string {
  const candidates = [
    ...(navigator.languages || []),
    navigator.language,
  ].filter((language): language is string => Boolean(language));

  for (const candidate of candidates) {
    const lang = candidate.toLowerCase();
    if (lang === 'en' || lang.startsWith('en-')) return 'en-us';
    if (lang === 'fr' || lang.startsWith('fr-')) return 'fr-fr';
    if (lang === 'de' || lang.startsWith('de-')) return 'de-de';
    if (lang === 'es' || lang.startsWith('es-')) return 'es-mx';
  }

  return 'en-us';
}
