/** Chiave della memoria del browser: la leggono l'app e lo script in testa alle pagine. */
export const STORAGE_KEY = 'sestetto:v1';

/** Tema del sito. «auto» segue l'impostazione del dispositivo. */
export type ThemeId = 'auto' | 'chiaro' | 'scuro';

export const THEMES: { value: ThemeId; label: string }[] = [
  { value: 'auto', label: 'Automatico' },
  { value: 'chiaro', label: 'Chiaro' },
  { value: 'scuro', label: 'Scuro' },
];

export function sanitizeTheme(value: unknown): ThemeId {
  return value === 'chiaro' || value === 'scuro' ? value : 'auto';
}

/**
 * Applica il tema alla pagina: l'attributo `data-tema` che legge il CSS e il colore della barra del browser.
 * Non deve usare nulla fuori dal proprio corpo: la build ne copia il testo nello script in testa alle pagine.
 */
export function applyTheme(theme: unknown, light: string, dark: string): void {
  const root = document.documentElement;
  const forced = theme === 'chiaro' || theme === 'scuro' ? theme : null;
  if (forced) root.setAttribute('data-tema', forced);
  else root.removeAttribute('data-tema');
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    const isDark = forced ? forced === 'scuro' : (meta.getAttribute('media') ?? '').includes('dark');
    meta.setAttribute('content', isDark ? dark : light);
  });
}

/** Script da eseguire prima che la pagina si disegni: chi ha scelto un tema non vede il lampo dell'altro. */
export function themeBootScript(light: string, dark: string): string {
  const args = [light, dark].map((color) => JSON.stringify(color)).join(',');
  return `try{(${applyTheme.toString()})(JSON.parse(localStorage.getItem(${JSON.stringify(STORAGE_KEY)})).settings.theme,${args})}catch{}`;
}
