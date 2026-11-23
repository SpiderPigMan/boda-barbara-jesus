import { describe, expect, it } from 'vitest';
import { ASSETS_MANIFEST } from './assets.manifest';

describe('ASSETS_MANIFEST configuration', () => {
  it('defines valid media paths and external URLs', () => {
    expect(ASSETS_MANIFEST.audio.welcomeSong).toMatch(/^\/assets\/audio\/.+\.mp3$/);
    expect(ASSETS_MANIFEST.images.coupleHero).toMatch(/^\/assets\/images\/.+/);
    expect(ASSETS_MANIFEST.images.venuePhoto).toMatch(/^\/assets\/images\/.+/);
    expect(ASSETS_MANIFEST.links.googleMapsVenue).toContain('Finca+Jardin+de+Acadi');
  });
});