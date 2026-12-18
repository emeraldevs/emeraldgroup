import { describe, it, expect } from 'vitest';
import { readLanguage, hasLanguagePreference, content } from '@/components/emerald/content';
describe('Emerald language preference', () => {
  it('defaults first-time visitors to English', () => { expect(readLanguage('')).toBe('en'); expect(hasLanguagePreference('')).toBe(false); });
  it('restores the Portuguese selection', () => { expect(readLanguage('other=1; emerald_language=pt')).toBe('pt'); expect(hasLanguagePreference('emerald_language=pt')).toBe(true); });
  it('falls back to English for invalid preferences and offers selection', () => { expect(readLanguage('emerald_language=fr')).toBe('en'); expect(hasLanguagePreference('emerald_language=fr')).toBe(false); });
  it('provides matching translation keys and all company focus entries', () => { expect(Object.keys(content.pt).sort()).toEqual(Object.keys(content.en).sort()); expect(content.pt.healthFocus).toHaveLength(content.en.healthFocus.length); expect(content.pt.systemsFocus).toHaveLength(content.en.systemsFocus.length); });
  it('keeps the interactive examples and guided journey available in both languages', () => {
    expect(Object.keys(content.pt.exploration).sort()).toEqual(Object.keys(content.en.exploration).sort());
    expect(content.pt.exploration.methodSteps).toHaveLength(content.en.exploration.methodSteps.length);
    expect(Object.keys(content.pt.exploration.healthDemo).sort()).toEqual(Object.keys(content.en.exploration.healthDemo).sort());
    expect(content.pt.exploration.healthDemo.appointments).toHaveLength(content.en.exploration.healthDemo.appointments.length);
    expect(content.pt.exploration.healthDemo.journeySteps).toHaveLength(content.en.exploration.healthDemo.journeySteps.length);
    expect(content.pt.exploration.healthDemo.indicatorDayTimeline).toHaveLength(content.en.exploration.healthDemo.indicatorDayTimeline.length);
    expect(content.pt.exploration.healthDemo.indicatorWeekTimeline).toHaveLength(content.en.exploration.healthDemo.indicatorWeekTimeline.length);
    expect(Object.keys(content.pt.exploration.systemsDemo).sort()).toEqual(Object.keys(content.en.exploration.systemsDemo).sort());
    expect(content.pt.exploration.systemsDemo.architectureModules).toHaveLength(content.en.exploration.systemsDemo.architectureModules.length);
    expect(content.pt.exploration.systemsDemo.integrationSteps).toHaveLength(content.en.exploration.systemsDemo.integrationSteps.length);
  });
});
