// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

async function load(env: Record<string, string>) {
  vi.resetModules();
  vi.unstubAllEnvs();
  for (const [k, v] of Object.entries(env)) vi.stubEnv(k, v);
  return import('../consent');
}

describe('consentimiento y Clarity', () => {
  beforeEach(() => {
    localStorage.clear();
    document.head.innerHTML = '';
    delete (window as { clarity?: unknown }).clarity;
  });
  afterEach(() => vi.unstubAllEnvs());

  it('sin VITE_CLARITY_ID ni GA4 no pide nada ni carga scripts', async () => {
    const c = await load({ VITE_CLARITY_ID: '', VITE_GA4_ID: '' });
    expect(c.NEEDS_CONSENT).toBe(false);
    c.saveConsent('granted');
    expect(document.getElementById('clarity')).toBeNull();
  });

  it('con ID no carga Clarity hasta que la persona acepta', async () => {
    const c = await load({ VITE_CLARITY_ID: 'abc123', VITE_GA4_ID: '' });
    expect(c.NEEDS_CONSENT).toBe(true);
    c.applyStoredConsent();
    expect(document.getElementById('clarity')).toBeNull();

    c.saveConsent('granted');
    const tag = document.getElementById('clarity') as HTMLScriptElement;
    expect(tag.src).toBe('https://www.clarity.ms/tag/abc123');
    expect(c.readConsent()).toBe('granted');
  });

  it('si rechaza, no carga Clarity', async () => {
    const c = await load({ VITE_CLARITY_ID: 'abc123', VITE_GA4_ID: '' });
    c.saveConsent('denied');
    expect(document.getElementById('clarity')).toBeNull();
  });

  it('en una visita nueva respeta el «sí» guardado', async () => {
    localStorage.setItem('acad-consent-v1', 'granted');
    const c = await load({ VITE_CLARITY_ID: 'abc123', VITE_GA4_ID: '' });
    c.applyStoredConsent();
    expect(document.getElementById('clarity')).not.toBeNull();
  });
});
