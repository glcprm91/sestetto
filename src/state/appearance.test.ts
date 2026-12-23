import { afterEach, describe, expect, it, vi } from 'vitest';
import { applyTheme, sanitizeTheme, themeBootScript } from './appearance';

function fakePage(stored: string | null) {
  const attributes = new Map<string, string>();
  const meta = (media: string) => {
    const values = new Map([['media', media], ['content', '']]);
    return { getAttribute: (name: string) => values.get(name) ?? null, setAttribute: (name: string, value: string) => void values.set(name, value) };
  };
  const metas = [meta('(prefers-color-scheme: light)'), meta('(prefers-color-scheme: dark)')];
  vi.stubGlobal('document', {
    documentElement: { setAttribute: (name: string, value: string) => attributes.set(name, value), removeAttribute: (name: string) => attributes.delete(name) },
    querySelectorAll: () => metas,
  });
  vi.stubGlobal('localStorage', { getItem: () => stored });
  return { theme: () => attributes.get('data-tema'), colors: () => metas.map((item) => item.getAttribute('content')) };
}

afterEach(() => vi.unstubAllGlobals());

describe('tema del sito', () => {
  it('scarta i valori sconosciuti', () => {
    expect(sanitizeTheme('scuro')).toBe('scuro');
    expect(sanitizeTheme('dispositivo')).toBe('dispositivo');
    expect(sanitizeTheme('blu')).toBe('chiaro');
    expect(sanitizeTheme(undefined)).toBe('chiaro');
  });

  it('scuro vale sempre, in automatico decide il dispositivo', () => {
    const page = fakePage(null);
    applyTheme('scuro', '#fff', '#000');
    expect(page.theme()).toBe('scuro');
    expect(page.colors()).toEqual(['#000', '#000']);
    applyTheme('dispositivo', '#fff', '#000');
    expect(page.theme()).toBe('dispositivo');
    expect(page.colors()).toEqual(['#fff', '#000']);
  });

  it('lo script in testa alla pagina applica la scelta salvata', () => {
    const page = fakePage(JSON.stringify({ settings: { theme: 'scuro' } }));
    new Function(themeBootScript('#fff', '#000'))();
    expect(page.theme()).toBe('scuro');
    expect(page.colors()).toEqual(['#000', '#000']);
  });

  it('senza una scelta resta chiaro, anche se il dispositivo è scuro', () => {
    const page = fakePage(null);
    applyTheme(undefined, '#fff', '#000');
    expect(page.theme()).toBeUndefined();
    expect(page.colors()).toEqual(['#fff', '#fff']);
  });

  it('lo script non si rompe se non c’è nulla di salvato', () => {
    const page = fakePage(null);
    expect(() => new Function(themeBootScript('#fff', '#000'))()).not.toThrow();
    expect(page.theme()).toBeUndefined();
  });
});
