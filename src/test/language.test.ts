import { describe, it, expect } from 'vitest';
import { readLanguage, hasLanguagePreference, content } from '@/components/emerald/content';
describe('Emerald language preference', () => {
  it('defaults first-time visitors to English', () => { expect(readLanguage('')).toBe('en'); expect(hasLanguagePreference('')).toBe(false); });
  it('restores the Portuguese selection', () => { expect(readLanguage('other=1; emerald_language=pt')).toBe('pt'); expect(hasLanguagePreference('emerald_language=pt')).toBe(true); });
  it('falls back to English for invalid preferences and offers selection', () => { expect(readLanguage('emerald_language=fr')).toBe('en'); expect(hasLanguagePreference('emerald_language=fr')).toBe(false); });
  it('provides matching translation keys and all company focus entries', () => { expect(Object.keys(content.pt).sort()).toEqual(Object.keys(content.en).sort()); expect(content.pt.healthFocus).toHaveLength(content.en.healthFocus.length); expect(content.pt.systemsFocus).toHaveLength(content.en.systemsFocus.length); });
});
