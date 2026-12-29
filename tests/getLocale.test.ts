import { describe, it, expect } from 'vitest'
import { getLocale } from '../src/utilities/getLocale'

describe('getLocale', () => {
  it('returns navigator.language in lowercase', () => {
    const original = Object.getOwnPropertyDescriptor(window.navigator, 'language');
    Object.defineProperty(window.navigator, 'language', { value: 'EN-US', configurable: true });
    expect(getLocale()).toBe('en-us');
    if (original) Object.defineProperty(window.navigator, 'language', original);
  });

  it('returns en-us if navigator.language is undefined', () => {
    const original = Object.getOwnPropertyDescriptor(window.navigator, 'language');
    Object.defineProperty(window.navigator, 'language', { value: undefined, configurable: true });
    expect(getLocale()).toBe('en-us');
    if (original) Object.defineProperty(window.navigator, 'language', original);
  });

  it('returns en-us if navigator.language is exactly "en"', () => {
    const original = Object.getOwnPropertyDescriptor(window.navigator, 'language');
    Object.defineProperty(window.navigator, 'language', { value: 'en', configurable: true });
    expect(getLocale()).toBe('en-us');
    if (original) Object.defineProperty(window.navigator, 'language', original);
  });

  it('uses the first supported preferred browser language', () => {
    const originalLanguages = Object.getOwnPropertyDescriptor(window.navigator, 'languages');
    const originalLanguage = Object.getOwnPropertyDescriptor(window.navigator, 'language');
    Object.defineProperty(window.navigator, 'languages', { value: ['en-US', 'fr-FR'], configurable: true });
    Object.defineProperty(window.navigator, 'language', { value: 'fr-FR', configurable: true });
    expect(getLocale()).toBe('en-us');
    if (originalLanguages) Object.defineProperty(window.navigator, 'languages', originalLanguages);
    if (originalLanguage) Object.defineProperty(window.navigator, 'language', originalLanguage);
  });

  it('uses a regional French preference', () => {
    const originalLanguages = Object.getOwnPropertyDescriptor(window.navigator, 'languages');
    const originalLanguage = Object.getOwnPropertyDescriptor(window.navigator, 'language');
    Object.defineProperty(window.navigator, 'languages', { value: ['fr-FR'], configurable: true });
    Object.defineProperty(window.navigator, 'language', { value: 'fr-FR', configurable: true });
    expect(getLocale()).toBe('fr-fr');
    if (originalLanguages) Object.defineProperty(window.navigator, 'languages', originalLanguages);
    if (originalLanguage) Object.defineProperty(window.navigator, 'language', originalLanguage);
  });
});
