import { describe, it, expect } from 'vitest';
import { resolveLayer, layers, experienceContent } from '@/components/emerald/experience-content';
describe('Interactive company exploration', () => {
  it('opens the core layer by default and safely handles invalid links', () => { expect(resolveLayer()).toBe('core');expect(resolveLayer('unknown')).toBe('core'); });
  it('restores the selected exploration layer from a shareable link', () => { expect(resolveLayer('connect')).toBe('connect');expect(resolveLayer('scale')).toBe('scale'); });
  it('provides all three layers in both company environments and languages', () => { for(const language of ['en','pt'] as const)for(const company of ['health','systems'] as const){const data=experienceContent[language][company];expect(data.titles).toHaveLength(layers.length);expect(data.descriptions).toHaveLength(layers.length);expect(data.tags).toHaveLength(layers.length);} });
});
