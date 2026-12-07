import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  GraduationCap,
  User,
  Tag,
  BookMarked,
  Landmark,
  HelpCircle,
  Search,
  Sliders,
  ArrowUp,
  ExternalLink,
  Globe,
  FileText,
  Eye,
} from 'lucide-react';

interface FooterProps {
  onGoHome: () => void;
  onGoToLearn: () => void;
  onGoToAuthors: () => void;
  onGoToTopics: () => void;
  onGoToGlossary: () => void;
  onGoToHistory: () => void;
  onGoToFAQ: () => void;
  onGoToCitations: () => void;
  onGoToSearch: () => void;
  onOpenA11y: () => void;
}

const GitHubIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
  </svg>
);

const COUNTER_NAMESPACE = 'radleftunity-marxsimplified';
const COUNTER_KEY = 'visits';
const SESSION_HIT_KEY = 'marx_simplified_hit_counted';
const LAST_COUNT_KEY = 'marx_simplified_last_hit_count';

export const Footer: React.FC<FooterProps> = ({
  onGoHome,
  onGoToLearn,
  onGoToAuthors,
  onGoToTopics,
  onGoToGlossary,
  onGoToHistory,
  onGoToFAQ,
  onGoToCitations,
  onGoToSearch,
  onOpenA11y,
}) => {
  const [hitCount, setHitCount] = useState<number | null>(() => {
    const cached = localStorage.getItem(LAST_COUNT_KEY);
    if (cached) {
      const parsed = Number(cached);
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
    }
    return null;
  });

  useEffect(() => {
    let isMounted = true;

    const syncHitCounter = async () => {
      try {
        const alreadyCounted = sessionStorage.getItem(SESSION_HIT_KEY) === '1';
        const action = alreadyCounted ? 'get' : 'hit';
        const response = await fetch(
          `https://abacus.jasoncameron.dev/${action}/${COUNTER_NAMESPACE}/${COUNTER_KEY}`
        );
        if (!response.ok) return;
        const data = (await response.json()) as { value?: number };
        if (typeof data.value === 'number' && Number.isFinite(data.value)) {
          if (!alreadyCounted) {
            sessionStorage.setItem(SESSION_HIT_KEY, '1');
          }
          localStorage.setItem(LAST_COUNT_KEY, String(data.value));
          if (isMounted) {
            setHitCount(data.value);
          }
        }
      } catch {
        // Silently keep cached fallback or hide counter if blocked/offline
      }
    };

    syncHitCounter();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleNavAndScroll = (action: () => void) => {
    action();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="site-footer-inner">
        <div className="site-footer-grid">
          {/* Brand and Editorial Summary */}
          <div className="site-footer-brand-col">
            <button
              type="button"
              className="site-footer-brand-btn"
              onClick={() => handleNavAndScroll(onGoHome)}
            >
              <img
                src="/images/logo/logo.png"
                alt="Marx Simplified"
                className="site-footer-logo"
              />
              <div className="site-footer-brand-text">
                <span className="site-footer-title">Marx Simplified</span>
                <span className="site-footer-subtitle">Accessible Theory Archive</span>
              </div>
            </button>

            <p className="site-footer-description">
              A structured reading archive for classical Marxist texts, modern plain-language
              summaries, interactive visual guides, and anti-imperialist historical analysis.
            </p>

            <div className="site-footer-social-row" aria-label="External links">
              <a
                href="https://github.com/RadLeftUnity/MarxSimplified"
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer-icon-link"
                aria-label="Marx Simplified GitHub Repository"
                title="GitHub Repository"
              >
                <GitHubIcon className="site-footer-github-icon" />
              </a>
              <a
                href="https://www.marxists.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer-pill-link"
              >
                <Globe className="site-footer-pill-icon" />
                <span>Marxists.org</span>
                <ExternalLink className="site-footer-ext-icon" />
              </a>
            </div>
          </div>

          {/* Column 1: Study and Texts */}
          <div className="site-footer-col">
            <h3 className="site-footer-col-heading">Study and Texts</h3>
            <ul className="site-footer-links">
              <li>
                <button
                  type="button"
                  className="site-footer-link-btn"
                  onClick={() => handleNavAndScroll(onGoHome)}
                >
                  <BookOpen className="site-footer-link-icon" />
                  <span>Library Catalog</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="site-footer-link-btn"
                  onClick={() => handleNavAndScroll(onGoToLearn)}
                >
                  <GraduationCap className="site-footer-link-icon" />
                  <span>Learn Visually</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="site-footer-link-btn"
                  onClick={() => handleNavAndScroll(onGoToAuthors)}
                >
                  <User className="site-footer-link-icon" />
                  <span>Authors Archive</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="site-footer-link-btn"
                  onClick={() => handleNavAndScroll(onGoToTopics)}
                >
                  <Tag className="site-footer-link-icon" />
                  <span>Theoretical Topics</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="site-footer-link-btn"
                  onClick={() => handleNavAndScroll(onGoToSearch)}
                >
                  <Search className="site-footer-link-icon" />
                  <span>Full-Text Search</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Reference and History */}
          <div className="site-footer-col">
            <h3 className="site-footer-col-heading">Reference and History</h3>
            <ul className="site-footer-links">
              <li>
                <button
                  type="button"
                  className="site-footer-link-btn"
                  onClick={() => handleNavAndScroll(onGoToHistory)}
                >
                  <Landmark className="site-footer-link-icon" />
                  <span>World History Map</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="site-footer-link-btn"
                  onClick={() => handleNavAndScroll(onGoToGlossary)}
                >
                  <BookMarked className="site-footer-link-icon" />
                  <span>Marxist Glossary</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="site-footer-link-btn"
                  onClick={() => handleNavAndScroll(onGoToFAQ)}
                >
                  <HelpCircle className="site-footer-link-icon" />
                  <span>FAQ and Misconceptions</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="site-footer-link-btn"
                  onClick={() => handleNavAndScroll(onGoToCitations)}
                >
                  <FileText className="site-footer-link-icon" />
                  <span>All Citations Archive</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div className="site-footer-col">
            <h3 className="site-footer-col-heading">Resources</h3>
            <ul className="site-footer-links">
              <li>
                <a
                  href="https://www.marxists.org/archive/marx/works/index.htm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-footer-link-anchor"
                >
                  <FileText className="site-footer-link-icon" />
                  <span>Primary Source Texts</span>
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/RadLeftUnity/MarxSimplified"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-footer-link-anchor"
                >
                  <GitHubIcon className="site-footer-link-icon" />
                  <span>Source Code on GitHub</span>
                </a>
              </li>
              <li>
                <button
                  type="button"
                  className="site-footer-link-btn"
                  onClick={onOpenA11y}
                >
                  <Sliders className="site-footer-link-icon" />
                  <span>Reading Preferences</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer-bottom">
          <div className="site-footer-bottom-left">
            {hitCount !== null && (
              <span
                className="site-footer-hit-counter"
                title="Persistent global visitor counter"
                aria-label={`Total site visits: ${hitCount.toLocaleString()}`}
              >
                <Eye className="site-footer-hit-icon" />
                <span>{hitCount.toLocaleString()} visits</span>
              </span>
            )}
          </div>

          <div className="site-footer-bottom-actions">
            <button
              type="button"
              className="site-footer-action-btn"
              onClick={onOpenA11y}
            >
              <Sliders className="site-footer-action-icon" />
              <span>Theme and Accessibility</span>
            </button>
            <button
              type="button"
              className="site-footer-action-btn"
              onClick={scrollToTop}
              aria-label="Back to top"
            >
              <ArrowUp className="site-footer-action-icon" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
