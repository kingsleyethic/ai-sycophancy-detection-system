const STORAGE_KEY = 'asds.evaluations.v1';
const THEME_KEY = 'asds.theme.v1';

export function loadEvaluations() {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed)) throw new Error('Saved evaluation data has an unexpected format.');
  return parsed;
}

export function saveEvaluations(evaluations) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(evaluations));
}

export function loadTheme() {
  return window.localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
}

export function saveTheme(theme) {
  window.localStorage.setItem(THEME_KEY, theme);
}
