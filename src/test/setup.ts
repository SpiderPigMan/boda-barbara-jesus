import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

afterEach(() => {
  cleanup();
});

// Mock global de reproducción multimedia para entorno jsdom
Object.defineProperty(window.HTMLMediaElement.prototype, 'play', {
  configurable: true,
  value: vi.fn().mockResolvedValue(undefined),
});

Object.defineProperty(window.HTMLMediaElement.prototype, 'pause', {
  configurable: true,
  value: vi.fn(),
});

// Mock de Web Animations API en HTMLElement y SVGElement para happy-dom
const mockAnimate = vi.fn().mockImplementation(() => ({
  finished: Promise.resolve(),
  cancel: vi.fn(),
  pause: vi.fn(),
  play: vi.fn(),
  reverse: vi.fn(),
  finish: vi.fn(),
  onfinish: null,
  oncancel: null,
  currentTime: 0,
  playState: 'finished',
}));

if (typeof HTMLElement !== 'undefined') {
  HTMLElement.prototype.animate = mockAnimate;
}
if (typeof SVGElement !== 'undefined') {
  SVGElement.prototype.animate = mockAnimate;
}