import { describe, expect, it, vi } from 'vitest';

vi.mock('next/font/google', () => ({
  Cormorant_Garamond: () => ({ variable: '--font-cormorant' }),
  Great_Vibes: () => ({ variable: '--font-great-vibes' }),
}));

import { metadata, viewport } from './layout';

describe('Production SEO, OpenGraph & Viewport Configuration', () => {
  it('configures OpenGraph metadata for WhatsApp link previews', () => {
    expect(metadata.title).toContain('Bárbara & Jesús');
    expect(metadata.openGraph?.title).toContain('Bárbara & Jesús');
    expect(metadata.openGraph?.description).toContain('Finca Jardín de Acadi');
    expect(metadata.openGraph?.locale).toBe('es_ES');
  });

  it('prevents public search engine indexing while keeping social sharing active', () => {
    expect(metadata.robots).toEqual({
      index: false,
      follow: false,
    });
  });

  it('sets olive green themeColor for mobile browsers', () => {
    expect(viewport.themeColor).toBe('#586E26');
  });
});