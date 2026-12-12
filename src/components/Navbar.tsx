import React, { useState, useEffect } from 'react';
import {
  Moon,
  Sun,
  Sliders,
  Search,
  User,
  Landmark,
  BookOpen,
  Tag,
  BookMarked,
  HelpCircle,
  GraduationCap,
  Menu,
  X,
  Scale,
} from 'lucide-react';
import { LanguageSelector } from './LanguageSelector';

export type Theme = 'dark' | 'sepia' | 'high-contrast' | 'gray' | 'light';

interface NavbarProps {
  onGoHome: () => void;
  onGoToCritique?: () => void;
  currentPage: string;
  onGoToGlossary: () => void;
  onGoToTopics?: () => void;
  onGoToHistory?: () => void;
  onGoToSearch?: () => void;
  onGoToAuthors?: () => void;
  onGoToFAQ?: () => void;
  onGoToLearn?: () => void;
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  onOpenA11y: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onGoHome,
  onGoToCritique,
  currentPage,
  onGoToGlossary,
  onGoToTopics,
  onGoToHistory,
  onGoToSearch,
  onGoToAuthors,
  onGoToFAQ,
  onGoToLearn,
  theme,
  onThemeChange,
  onOpenA11y,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPage]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileMenuOpen]);

  const handleMobileNav = (action?: () => void) => {
    setMobileMenuOpen(false);
    action?.();
  };

  return (
    <header className="navbar glass-header">
      <div className="navbar-logo-container" onClick={() => handleMobileNav(onGoHome)}>
        <img
          src="/images/logo/logo.png"
          alt="Marx Simplified"
          className="navbar-logo-img"
        />
      </div>

      {/* Desktop Navigation */}
      <nav className="navbar-nav" aria-label="Primary navigation">
        <button
          onClick={onGoHome}
          className={`nav-btn ${currentPage === 'library' ? 'nav-btn-active' : ''}`}
          id="nav-btn-library"
        >
          <BookOpen className="btn-small-icon text-gold" />
          <span>Library</span>
        </button>
        <button
          onClick={onGoToCritique}
          className={`nav-btn ${currentPage === 'critique' ? 'nav-btn-active' : ''}`}
          id="nav-btn-critique"
          title="Marxist-Leninist critique of non-Marxist, anarchist, and revisionist texts"
        >
          <Scale className="btn-small-icon text-gold" />
          <span>Critique</span>
        </button>
        <button
          onClick={onGoToLearn}
          className={`nav-btn ${currentPage === 'learn' ? 'nav-btn-active' : ''}`}
          id="nav-btn-learn"
          title="Learn Marxist fundamentals visually"
        >
          <GraduationCap className="btn-small-icon text-gold" />
          <span>Learn</span>
        </button>
        <button
          onClick={onGoToAuthors}
          className={`nav-btn ${currentPage === 'authors' ? 'nav-btn-active' : ''}`}
          id="nav-btn-authors"
        >
          <User className="btn-small-icon text-gold" />
          <span>Authors</span>
        </button>
        <button
          onClick={onGoToTopics}
          className={`nav-btn ${currentPage === 'topics' ? 'nav-btn-active' : ''}`}
          id="nav-btn-topics"
        >
          <Tag className="btn-small-icon text-gold" />
          <span>Topics</span>
        </button>
        <button
          onClick={onGoToGlossary}
          className={`nav-btn ${currentPage === 'glossary' ? 'nav-btn-active' : ''}`}
          id="nav-btn-glossary"
        >
          <BookMarked className="btn-small-icon text-gold" />
          <span>Glossary</span>
        </button>
        <button
          onClick={onGoToHistory}
          className={`nav-btn ${currentPage === 'history' ? 'nav-btn-active' : ''}`}
          id="nav-btn-history"
          title="Explore Actually Existing Socialist and Anti-Imperialist State Histories"
        >
          <Landmark className="btn-small-icon text-gold" />
          <span>History</span>
        </button>
        <button
          onClick={onGoToFAQ}
          className={`nav-btn ${currentPage === 'faq' ? 'nav-btn-active' : ''}`}
          id="nav-btn-faq"
          title="Frequently Asked Questions and Theory-Backed Answers"
        >
          <HelpCircle className="btn-small-icon text-gold" />
          <span>FAQ</span>
        </button>
        <button
          onClick={onGoToSearch}
          className={`nav-btn ${currentPage === 'search' ? 'nav-btn-active' : ''}`}
          id="nav-btn-search"
          title="Search full texts and annotations across all books"
        >
          <Search className="btn-small-icon text-gold" />
          <span>Search</span>
        </button>

        {/* Accessibility and Reading Options Button */}
        <button
          onClick={onOpenA11y}
          className="nav-btn a11y-trigger-btn"
          id="nav-btn-a11y"
          title="Open Text Size and Accessibility Settings (Alt+A)"
        >
          <Sliders className="btn-small-icon text-gold" />
          <span>Text &amp; Display</span>
        </button>

        {/* Language Translator Selector */}
        <LanguageSelector />

        {/* Quick Theme Picker */}
        <div className="theme-toggle-group hide-mobile">
          <button
            title="Dark Theme"
            onClick={() => onThemeChange('dark')}
            className={`theme-btn ${theme === 'dark' ? 'active' : ''}`}
            id="theme-btn-dark"
          >
            <Moon className="theme-btn-icon" />
            <span className="theme-btn-label">Dark</span>
          </button>

          <button
            title="Warm Sepia Theme"
            onClick={() => onThemeChange('sepia')}
            className={`theme-btn ${theme === 'sepia' ? 'active' : ''}`}
            id="theme-btn-sepia"
          >
            <Sun className="theme-btn-icon" />
            <span className="theme-btn-label">Sepia</span>
          </button>

          <button
            title="High Contrast Theme"
            onClick={() => onThemeChange('high-contrast')}
            className={`theme-btn ${theme === 'high-contrast' ? 'active' : ''}`}
            id="theme-btn-high-contrast"
          >
            <Sliders className="theme-btn-icon" />
            <span className="theme-btn-label">Contrast</span>
          </button>
        </div>
      </nav>

      {/* Mobile Compact Action Bar */}
      <div className="navbar-mobile-actions">
        <LanguageSelector compact />
        <button
          type="button"
          onClick={() => handleMobileNav(onGoToSearch)}
          className={`navbar-mobile-icon-btn ${currentPage === 'search' ? 'active' : ''}`}
          aria-label="Search"
          title="Search"
        >
          <Search className="btn-small-icon text-gold" />
        </button>
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onOpenA11y();
          }}
          className="navbar-mobile-icon-btn"
          aria-label="Text and Display settings"
          title="Text and Display settings"
        >
          <Sliders className="btn-small-icon text-gold" />
        </button>
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className={`navbar-mobile-menu-btn ${mobileMenuOpen ? 'active' : ''}`}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileMenuOpen ? <X className="btn-small-icon" /> : <Menu className="btn-small-icon" />}
          <span>Menu</span>
        </button>
      </div>

      {/* Mobile Slide-Down Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="navbar-mobile-drawer glass-panel" role="dialog" aria-label="Mobile navigation">
          <div className="mobile-drawer-grid">
            <button
              onClick={() => handleMobileNav(onGoHome)}
              className={`mobile-drawer-link ${currentPage === 'library' ? 'active' : ''}`}
            >
              <BookOpen className="btn-small-icon text-gold" />
              <span>Library</span>
            </button>
            <button
              onClick={() => handleMobileNav(onGoToCritique)}
              className={`mobile-drawer-link ${currentPage === 'critique' ? 'active' : ''}`}
            >
              <Scale className="btn-small-icon text-gold" />
              <span>Critique</span>
            </button>
            <button
              onClick={() => handleMobileNav(onGoToLearn)}
              className={`mobile-drawer-link ${currentPage === 'learn' ? 'active' : ''}`}
            >
              <GraduationCap className="btn-small-icon text-gold" />
              <span>Learn</span>
            </button>
            <button
              onClick={() => handleMobileNav(onGoToAuthors)}
              className={`mobile-drawer-link ${currentPage === 'authors' ? 'active' : ''}`}
            >
              <User className="btn-small-icon text-gold" />
              <span>Authors</span>
            </button>
            <button
              onClick={() => handleMobileNav(onGoToTopics)}
              className={`mobile-drawer-link ${currentPage === 'topics' ? 'active' : ''}`}
            >
              <Tag className="btn-small-icon text-gold" />
              <span>Topics</span>
            </button>
            <button
              onClick={() => handleMobileNav(onGoToGlossary)}
              className={`mobile-drawer-link ${currentPage === 'glossary' ? 'active' : ''}`}
            >
              <BookMarked className="btn-small-icon text-gold" />
              <span>Glossary</span>
            </button>
            <button
              onClick={() => handleMobileNav(onGoToHistory)}
              className={`mobile-drawer-link ${currentPage === 'history' ? 'active' : ''}`}
            >
              <Landmark className="btn-small-icon text-gold" />
              <span>History</span>
            </button>
            <button
              onClick={() => handleMobileNav(onGoToFAQ)}
              className={`mobile-drawer-link ${currentPage === 'faq' ? 'active' : ''}`}
            >
              <HelpCircle className="btn-small-icon text-gold" />
              <span>FAQ</span>
            </button>
            <button
              onClick={() => handleMobileNav(onGoToSearch)}
              className={`mobile-drawer-link ${currentPage === 'search' ? 'active' : ''}`}
            >
              <Search className="btn-small-icon text-gold" />
              <span>Search</span>
            </button>
          </div>

          <div className="mobile-drawer-footer">
            <div className="mobile-drawer-themes" role="group" aria-label="Theme selection">
              <button
                onClick={() => onThemeChange('dark')}
                className={`theme-btn ${theme === 'dark' ? 'active' : ''}`}
              >
                <Moon className="theme-btn-icon" />
                <span>Dark</span>
              </button>
              <button
                onClick={() => onThemeChange('sepia')}
                className={`theme-btn ${theme === 'sepia' ? 'active' : ''}`}
              >
                <Sun className="theme-btn-icon" />
                <span>Sepia</span>
              </button>
              <button
                onClick={() => onThemeChange('high-contrast')}
                className={`theme-btn ${theme === 'high-contrast' ? 'active' : ''}`}
              >
                <Sliders className="theme-btn-icon" />
                <span>Contrast</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
