import React from 'react';
import strings from '../i18n/strings';

export const LANGUAGES = ['en-GB', 'pt-BR'];
export const TEXT_SCALES = [0.875, 1, 1.125, 1.25, 1.5];
const DEFAULT_SCALE = 1;

const PreferencesContext = React.createContext(null);

function readStored(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (error) {
    return null;
  }
}

function store(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch (error) {
    // Storage can be unavailable (private mode); the preference still applies for this visit.
  }
}

function initialTheme() {
  const saved = readStored('theme');
  if (saved === 'light' || saved === 'dark') return saved;
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : 'light';
}

function initialLanguage() {
  const saved = readStored('lang');
  if (LANGUAGES.includes(saved)) return saved;
  const browser = (navigator.language || '').toLowerCase();
  return browser.startsWith('pt') ? 'pt-BR' : 'en-GB';
}

function initialScale() {
  const saved = parseInt(readStored('textScale'), 10);
  return Number.isInteger(saved) && saved >= 0 && saved < TEXT_SCALES.length ? saved : DEFAULT_SCALE;
}

function format(text, vars) {
  if (!vars) return text;
  return Object.keys(vars).reduce((out, key) => out.split(`{${key}}`).join(vars[key]), text);
}

export function PreferencesProvider({ children }) {
  const [theme, setThemeState] = React.useState(initialTheme);
  const [lang, setLangState] = React.useState(initialLanguage);
  const [scaleIndex, setScaleIndex] = React.useState(initialScale);

  React.useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0e191d' : '#f2f5f3');
  }, [theme]);

  React.useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  React.useEffect(() => {
    document.documentElement.style.fontSize = `${TEXT_SCALES[scaleIndex] * 100}%`;
  }, [scaleIndex]);

  const value = React.useMemo(() => {
    const dictionary = strings[lang] || strings['en-GB'];

    const t = (key, vars) => format(dictionary[key] ?? strings['en-GB'][key] ?? key, vars);
    const tn = (key, count) => t(`${key}.${count === 1 ? 'one' : 'other'}`, { n: count });

    // Content fields are either plain strings (same in both languages) or { en, pt }.
    const pick = (field) => {
      if (field && typeof field === 'object' && !React.isValidElement(field) && 'en' in field) {
        return lang === 'pt-BR' ? field.pt ?? field.en : field.en;
      }
      return field;
    };

    const changeScale = (index) => {
      const next = Math.min(Math.max(index, 0), TEXT_SCALES.length - 1);
      setScaleIndex(next);
      store('textScale', String(next));
    };

    return {
      theme,
      toggleTheme: () => {
        const next = theme === 'dark' ? 'light' : 'dark';
        setThemeState(next);
        store('theme', next);
      },
      lang,
      setLang: (next) => {
        setLangState(next);
        store('lang', next);
      },
      scaleIndex,
      scalePercent: Math.round(TEXT_SCALES[scaleIndex] * 100),
      canShrink: scaleIndex > 0,
      canGrow: scaleIndex < TEXT_SCALES.length - 1,
      shrinkText: () => changeScale(scaleIndex - 1),
      growText: () => changeScale(scaleIndex + 1),
      resetText: () => changeScale(DEFAULT_SCALE),
      t,
      tn,
      pick,
    };
  }, [theme, lang, scaleIndex]);

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences() {
  return React.useContext(PreferencesContext);
}

export function usePageTitle(title) {
  React.useEffect(() => {
    document.title = title ? `${title} – Nathan Gavenski` : 'Nathan Gavenski';
  }, [title]);
}
