import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Globe, ChevronDown, Check, Search, RotateCcw, Loader2 } from 'lucide-react';
import {
  SUPPORTED_LANGUAGES,
  LANG_CHANGED_EVENT,
  getSavedLanguage,
  getLanguageOption,
  applySiteLanguage,
  loadGoogleTranslate,
  autoDetectLanguageByCountry,
} from '../utils/googleTranslate';

interface LanguageSelectorProps {
  compact?: boolean;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ compact = false }) => {
  const [open, setOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState<string>(() => getSavedLanguage());
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const activeOption = useMemo(() => getLanguageOption(currentLang), [currentLang]);

  // Auto-load saved non-English language or detect country language on first visit
  useEffect(() => {
    const handleLangEvent = (e: Event) => {
      const code = (e as CustomEvent<string>).detail;
      if (code) setCurrentLang(code);
    };
    window.addEventListener(LANG_CHANGED_EVENT, handleLangEvent);

    if (currentLang !== 'en') {
      loadGoogleTranslate().catch(() => {
        // Silent background fallback; error surfaces if user opens menu
      });
    } else {
      autoDetectLanguageByCountry().catch(() => {
        // Ignore silent geolocation errors
      });
    }

    return () => {
      window.removeEventListener(LANG_CHANGED_EVENT, handleLangEvent);
    };
  }, [currentLang]);

  // Close dropdown on outside click or Escape
  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);

    const focusTimer = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 50);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [open]);

  const filteredLanguages = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SUPPORTED_LANGUAGES;
    return SUPPORTED_LANGUAGES.filter(
      (lang) =>
        lang.englishName.toLowerCase().includes(q) ||
        lang.nativeName.toLowerCase().includes(q) ||
        lang.shortCode.toLowerCase().includes(q) ||
        lang.code.toLowerCase().includes(q)
    );
  }, [query]);

  const handleSelectLanguage = async (code: string) => {
    setError(null);
    setLoading(true);
    try {
      await applySiteLanguage(code, { manual: true });
      setCurrentLang(code);
      setOpen(false);
      setQuery('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to reach translation service. Check your connection or ad-blocker.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      ref={wrapperRef}
      className={`lang-selector-wrapper notranslate ${compact ? 'lang-selector-compact' : ''}`}
      translate="no"
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`lang-selector-btn ${currentLang !== 'en' ? 'lang-selector-active' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Select language (current: ${activeOption.englishName})`}
        title={`Translate website (current: ${activeOption.englishName})`}
        id={compact ? 'lang-selector-btn-mobile' : 'lang-selector-btn'}
      >
        {loading ? (
          <Loader2 className="lang-globe-icon spin" />
        ) : (
          <Globe className="lang-globe-icon text-gold" />
        )}
        <span className="lang-preview-code">{activeOption.shortCode}</span>
        {!compact && (
          <span className="lang-preview-name">{activeOption.nativeName}</span>
        )}
        <ChevronDown className={`lang-chevron-icon ${open ? 'rotated' : ''}`} />
      </button>

      {open && (
        <div
          className="lang-dropdown glass-panel"
          role="dialog"
          aria-label="Language selection"
        >
          <div className="lang-dropdown-header">
            <div className="lang-search-box">
              <Search className="lang-search-icon" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search languages..."
                className="lang-search-input"
                aria-label="Search languages"
              />
            </div>
            {currentLang !== 'en' && (
              <button
                type="button"
                onClick={() => handleSelectLanguage('en')}
                className="lang-reset-btn"
                title="Restore original English"
              >
                <RotateCcw className="lang-reset-icon" />
                <span>Original English</span>
              </button>
            )}
          </div>

          {error && <div className="lang-error-banner">{error}</div>}

          <div className="lang-options-list" role="listbox" aria-label="Languages">
            {filteredLanguages.length === 0 ? (
              <div className="lang-empty-state">No matching languages found.</div>
            ) : (
              filteredLanguages.map((lang) => {
                const isSelected = lang.code === currentLang;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelectLanguage(lang.code)}
                    className={`lang-option-btn ${isSelected ? 'selected' : ''}`}
                  >
                    <span className="lang-option-code">{lang.shortCode}</span>
                    <span className="lang-option-names">
                      <span className="lang-option-native">{lang.nativeName}</span>
                      <span className="lang-option-english">{lang.englishName}</span>
                    </span>
                    {isSelected && <Check className="lang-check-icon text-gold" />}
                  </button>
                );
              })
            )}
          </div>

          <div className="lang-dropdown-footer">
            Live page translation for all UI, theory guides, and books
          </div>
        </div>
      )}
    </div>
  );
};
