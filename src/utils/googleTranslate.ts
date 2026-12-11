export interface LanguageOption {
  code: string;
  shortCode: string;
  englishName: string;
  nativeName: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', shortCode: 'EN', englishName: 'English (Original)', nativeName: 'English' },
  { code: 'es', shortCode: 'ES', englishName: 'Spanish', nativeName: 'Español' },
  { code: 'fr', shortCode: 'FR', englishName: 'French', nativeName: 'Français' },
  { code: 'de', shortCode: 'DE', englishName: 'German', nativeName: 'Deutsch' },
  { code: 'pt', shortCode: 'PT', englishName: 'Portuguese', nativeName: 'Português' },
  { code: 'ru', shortCode: 'RU', englishName: 'Russian', nativeName: 'Русский' },
  { code: 'zh-CN', shortCode: 'ZH', englishName: 'Chinese (Simplified)', nativeName: '简体中文' },
  { code: 'zh-TW', shortCode: '繁', englishName: 'Chinese (Traditional)', nativeName: '繁體中文' },
  { code: 'ar', shortCode: 'AR', englishName: 'Arabic', nativeName: 'العربية' },
  { code: 'hi', shortCode: 'HI', englishName: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'bn', shortCode: 'BN', englishName: 'Bengali', nativeName: 'বাংলা' },
  { code: 'ja', shortCode: 'JA', englishName: 'Japanese', nativeName: '日本語' },
  { code: 'ko', shortCode: 'KO', englishName: 'Korean', nativeName: '한국어' },
  { code: 'it', shortCode: 'IT', englishName: 'Italian', nativeName: 'Italiano' },
  { code: 'nl', shortCode: 'NL', englishName: 'Dutch', nativeName: 'Nederlands' },
  { code: 'pl', shortCode: 'PL', englishName: 'Polish', nativeName: 'Polski' },
  { code: 'tr', shortCode: 'TR', englishName: 'Turkish', nativeName: 'Türkçe' },
  { code: 'uk', shortCode: 'UK', englishName: 'Ukrainian', nativeName: 'Українська' },
  { code: 'vi', shortCode: 'VI', englishName: 'Vietnamese', nativeName: 'Tiếng Việt' },
  { code: 'id', shortCode: 'ID', englishName: 'Indonesian', nativeName: 'Bahasa Indonesia' },
  { code: 'fa', shortCode: 'FA', englishName: 'Persian', nativeName: 'فارسی' },
  { code: 'ur', shortCode: 'UR', englishName: 'Urdu', nativeName: 'اردو' },
  { code: 'sw', shortCode: 'SW', englishName: 'Swahili', nativeName: 'Kiswahili' },
  { code: 'th', shortCode: 'TH', englishName: 'Thai', nativeName: 'ไทย' },
  { code: 'el', shortCode: 'EL', englishName: 'Greek', nativeName: 'Ελληνικά' },
  { code: 'sv', shortCode: 'SV', englishName: 'Swedish', nativeName: 'Svenska' },
  { code: 'no', shortCode: 'NO', englishName: 'Norwegian', nativeName: 'Norsk' },
  { code: 'da', shortCode: 'DA', englishName: 'Danish', nativeName: 'Dansk' },
  { code: 'fi', shortCode: 'FI', englishName: 'Finnish', nativeName: 'Suomi' },
  { code: 'cs', shortCode: 'CS', englishName: 'Czech', nativeName: 'Čeština' },
  { code: 'ro', shortCode: 'RO', englishName: 'Romanian', nativeName: 'Română' },
  { code: 'hu', shortCode: 'HU', englishName: 'Hungarian', nativeName: 'Magyar' },
  { code: 'he', shortCode: 'HE', englishName: 'Hebrew', nativeName: 'עברית' },
];

const LANG_STORAGE_KEY = 'marx_simplified_lang';
const LANG_MANUAL_KEY = 'marx_simplified_lang_manual';
const GEO_LANG_SESSION_KEY = 'marx_simplified_geo_lang';
export const LANG_CHANGED_EVENT = 'marx-lang-changed';

const COUNTRY_TO_LANG: Record<string, string> = {
  // English-majority
  US: 'en', GB: 'en', CA: 'en', AU: 'en', NZ: 'en', IE: 'en', ZA: 'en', JM: 'en', NG: 'en', GH: 'en',
  // French
  FR: 'fr', MC: 'fr', SN: 'fr', CI: 'fr', ML: 'fr', BF: 'fr', NE: 'fr', TG: 'fr', BJ: 'fr', GA: 'fr', CG: 'fr', CD: 'fr', MG: 'fr', HT: 'fr',
  // Spanish
  ES: 'es', MX: 'es', AR: 'es', CO: 'es', CL: 'es', PE: 'es', VE: 'es', CU: 'es', EC: 'es', GT: 'es', BO: 'es', DO: 'es', HN: 'es', PY: 'es', SV: 'es', NI: 'es', CR: 'es', PA: 'es', UY: 'es', PR: 'es',
  // German
  DE: 'de', AT: 'de', LI: 'de',
  // Portuguese
  BR: 'pt', PT: 'pt', AO: 'pt', MZ: 'pt', CV: 'pt',
  // Russian
  RU: 'ru', BY: 'ru',
  // Chinese
  CN: 'zh-CN', SG: 'zh-CN', TW: 'zh-TW', HK: 'zh-TW', MO: 'zh-TW',
  // Arabic
  EG: 'ar', SA: 'ar', MA: 'ar', DZ: 'ar', IQ: 'ar', JO: 'ar', LB: 'ar', SY: 'ar', TN: 'ar', PS: 'ar', YE: 'ar', OM: 'ar', QA: 'ar', KW: 'ar', AE: 'ar', BH: 'ar', LY: 'ar', SD: 'ar',
  // Other major languages
  JP: 'ja', KR: 'ko', IT: 'it', SM: 'it', NL: 'nl', SR: 'nl', PL: 'pl', TR: 'tr', UA: 'uk', VN: 'vi', ID: 'id',
  IR: 'fa', PK: 'ur', IN: 'hi', BD: 'bn', TZ: 'sw', KE: 'sw', TH: 'th', GR: 'el', CY: 'el',
  SE: 'sv', NO: 'no', DK: 'da', FI: 'fi', CZ: 'cs', RO: 'ro', MD: 'ro', HU: 'hu', IL: 'he',
};

let safeDomInstalled = false;
let scriptLoadPromise: Promise<void> | null = null;
let autoDetectPromise: Promise<string | null> | null = null;

/**
 * Patches Node.prototype.removeChild and insertBefore so React reconciliation
 * does not throw NotFoundError when Google Translate wraps text nodes in <font>.
 */
export function installReactTranslateSafeDom(): void {
  if (safeDomInstalled || typeof Node !== 'function' || !Node.prototype) return;
  safeDomInstalled = true;

  const originalRemoveChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(child: T): T {
    if (child.parentNode !== this) {
      return child;
    }
    return originalRemoveChild.apply(this, [child]) as T;
  };

  const originalInsertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(
    newNode: T,
    referenceNode: Node | null
  ): T {
    if (referenceNode && referenceNode.parentNode !== this) {
      return newNode;
    }
    return originalInsertBefore.apply(this, [newNode, referenceNode]) as T;
  };
}

function getCookieValue(name: string): string | null {
  const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

function setGoogTransCookie(targetLang: string): void {
  if (targetLang === 'en') {
    const expired = 'expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    document.cookie = `googtrans=; ${expired}`;
    if (window.location.hostname && window.location.hostname !== 'localhost') {
      document.cookie = `googtrans=; ${expired}; domain=${window.location.hostname}`;
      document.cookie = `googtrans=; ${expired}; domain=.${window.location.hostname}`;
    }
    return;
  }

  const val = `/en/${targetLang}`;
  document.cookie = `googtrans=${val}; path=/`;
  if (window.location.hostname && window.location.hostname !== 'localhost') {
    document.cookie = `googtrans=${val}; path=/; domain=${window.location.hostname}`;
  }
}

export function getSavedLanguage(): string {
  const cookie = getCookieValue('googtrans');
  if (cookie && cookie.startsWith('/en/')) {
    const code = cookie.slice(4);
    if (code && code !== 'en') return code;
  }
  const saved = localStorage.getItem(LANG_STORAGE_KEY);
  return saved || 'en';
}

export function getLanguageOption(code: string): LanguageOption {
  return (
    SUPPORTED_LANGUAGES.find((l) => l.code === code) || {
      code,
      shortCode: code.slice(0, 2).toUpperCase(),
      englishName: code,
      nativeName: code,
    }
  );
}

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement: new (
          options: {
            pageLanguage: string;
            includedLanguages?: string;
            autoDisplay?: boolean;
          },
          elementId: string
        ) => unknown;
      };
    };
  }
}

function ensureContainer(): HTMLElement {
  let container = document.getElementById('google_translate_element');
  if (!container) {
    container = document.createElement('div');
    container.id = 'google_translate_element';
    container.className = 'notranslate';
    container.setAttribute('aria-hidden', 'true');
    container.style.display = 'none';
    document.body.appendChild(container);
  }
  return container;
}

export function loadGoogleTranslate(): Promise<void> {
  if (scriptLoadPromise) return scriptLoadPromise;

  scriptLoadPromise = new Promise<void>((resolve, reject) => {
    ensureContainer();

    const waitForCombo = (attemptsLeft: number) => {
      const combo = document.querySelector<HTMLSelectElement>('.goog-te-combo');
      if (combo) {
        resolve();
        return;
      }
      if (attemptsLeft <= 0) {
        reject(new Error('Translation widget did not initialize in time.'));
        return;
      }
      window.setTimeout(() => waitForCombo(attemptsLeft - 1), 120);
    };

    if (window.google?.translate?.TranslateElement) {
      if (!document.querySelector('.goog-te-combo')) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            autoDisplay: false,
          },
          'google_translate_element'
        );
      }
      waitForCombo(40);
      return;
    }

    window.googleTranslateElementInit = () => {
      if (window.google?.translate?.TranslateElement) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            autoDisplay: false,
          },
          'google_translate_element'
        );
        waitForCombo(50);
      } else {
        reject(new Error('Google Translate element unavailable.'));
      }
    };

    const existingScript = document.getElementById('google-translate-script');
    if (existingScript) {
      waitForCombo(50);
      return;
    }

    const script = document.createElement('script');
    script.id = 'google-translate-script';
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    script.onerror = () => {
      scriptLoadPromise = null;
      reject(new Error('Could not load translation service (check connection or ad-blocker).'));
    };
    document.body.appendChild(script);
  });

  return scriptLoadPromise;
}

export async function applySiteLanguage(
  targetLang: string,
  options: { manual?: boolean } = { manual: true }
): Promise<void> {
  localStorage.setItem(LANG_STORAGE_KEY, targetLang);
  if (options.manual !== false) {
    localStorage.setItem(LANG_MANUAL_KEY, 'true');
  }
  setGoogTransCookie(targetLang);
  window.dispatchEvent(new CustomEvent(LANG_CHANGED_EVENT, { detail: targetLang }));

  if (targetLang === 'en') {
    document.documentElement.lang = 'en';
    const combo = document.querySelector<HTMLSelectElement>('.goog-te-combo');
    if (combo || document.documentElement.classList.contains('translated-ltr') || document.documentElement.classList.contains('translated-rtl')) {
      window.location.reload();
    }
    return;
  }

  document.documentElement.lang = targetLang;
  await loadGoogleTranslate();

  const combo = document.querySelector<HTMLSelectElement>('.goog-te-combo');
  if (combo) {
    combo.value = targetLang;
    combo.dispatchEvent(new Event('change', { bubbles: true }));
  }
}

function getBrowserFallbackLanguage(): string | null {
  const browserLang = navigator.language || navigator.languages?.[0];
  if (!browserLang) return null;

  const exact = SUPPORTED_LANGUAGES.find(
    (l) => l.code.toLowerCase() === browserLang.toLowerCase()
  );
  if (exact) return exact.code;

  const base = browserLang.split('-')[0].toLowerCase();
  const byBase = SUPPORTED_LANGUAGES.find((l) => l.code.toLowerCase() === base);
  return byBase ? byBase.code : null;
}

export function autoDetectLanguageByCountry(): Promise<string | null> {
  if (autoDetectPromise) return autoDetectPromise;

  autoDetectPromise = (async () => {
    // Respect explicit manual language choice (including choosing English)
    if (localStorage.getItem(LANG_MANUAL_KEY) === 'true') {
      return null;
    }

    const existingCookie = getCookieValue('googtrans');
    if (existingCookie && existingCookie.startsWith('/en/')) {
      return null;
    }

    let detectedLang: string | null = sessionStorage.getItem(GEO_LANG_SESSION_KEY);

    if (!detectedLang) {
      try {
        const controller = new AbortController();
        const timeout = window.setTimeout(() => controller.abort(), 2500);
        const res = await fetch('https://api.country.is/', { signal: controller.signal });
        window.clearTimeout(timeout);
        if (res.ok) {
          const data = (await res.json()) as { country?: string };
          const iso = data.country?.toUpperCase();
          if (iso && COUNTRY_TO_LANG[iso]) {
            detectedLang = COUNTRY_TO_LANG[iso];
          }
        }
      } catch {
        // Fallback to browser locale if IP geolocation is blocked or offline
      }

      if (!detectedLang) {
        detectedLang = getBrowserFallbackLanguage() || 'en';
      }

      sessionStorage.setItem(GEO_LANG_SESSION_KEY, detectedLang);
    }

    if (detectedLang && detectedLang !== 'en') {
      await applySiteLanguage(detectedLang, { manual: false });
      return detectedLang;
    }

    return 'en';
  })();

  return autoDetectPromise;
}
