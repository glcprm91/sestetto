/** Chiave della memoria del browser: la leggono l'app e lo script in testa alle pagine. */
export const STORAGE_KEY = 'sestetto:v1';

/** Tema del sito. Si parte dal chiaro; «dispositivo» segue l'impostazione del telefono o del computer. */
export type ThemeId = 'chiaro' | 'scuro' | 'dispositivo';

export const DEFAULT_THEME: ThemeId = 'chiaro';

export const THEMES: { value: ThemeId; label: string }[] = [
  { value: 'chiaro', label: 'Chiaro' },
  { value: 'scuro', label: 'Scuro' },
  { value: 'dispositivo', label: 'Automatico' },
];

export function sanitizeTheme(value: unknown): ThemeId {
  return value === 'scuro' || value === 'dispositivo' ? value : DEFAULT_THEME;
}

/**
 * Applica il tema alla pagina: l'attributo `data-tema` che legge il CSS e il colore della barra del browser.
 * Non deve usare nulla fuori dal proprio corpo: la build ne copia il testo nello script in testa alle pagine.
 */
export function applyTheme(theme: unknown, light: string, dark: string): void {
  const root = document.documentElement;
  // Senza attributo vale il tema chiaro.
  if (theme === 'scuro' || theme === 'dispositivo') root.setAttribute('data-tema', theme);
  else root.removeAttribute('data-tema');
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    const isDark = theme === 'scuro' || (theme === 'dispositivo' && (meta.getAttribute('media') ?? '').includes('dark'));
    meta.setAttribute('content', isDark ? dark : light);
  });
}

/** Script da eseguire prima che la pagina si disegni: chi ha scelto un tema non vede il lampo dell'altro. */
export function themeBootScript(light: string, dark: string): string {
  const args = [light, dark].map((color) => JSON.stringify(color)).join(',');
  return `try{(${applyTheme.toString()})(JSON.parse(localStorage.getItem(${JSON.stringify(STORAGE_KEY)})).settings.theme,${args})}catch{}`;
}
