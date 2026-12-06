import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { glossary, getTermSlug } from '../data/glossary';
import type { GlossaryTerm, TheoryTag } from '../data/glossary';
import { Sparkles, HelpCircle, Lightbulb, Link as LinkIcon, Check, Tag, Search, X, ArrowLeft, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { FormattedText } from '../components/FormattedText';
import { CopyImageButton } from '../components/CopyImageButton';
import { PageJumpControl } from '../components/PageJumpControl';
import { generateGlossaryCardCanvas } from '../utils/shareCardCanvas';

const THEORY_OPTIONS: Array<'All' | TheoryTag> = [
  'All',
  'Classical Marxism',
  'Marxism-Leninism',
  'Trotskyism',
  'Maoism',
  'Anarcho-Communism',
  'Stalinism',
  'Dengism',
  'Xi Jinping Thought',
  'Juche',
  'Anti-Colonial Socialism',
  'Guevarism',
  'Capitalist Theory',
  'Fascism Analysis',
  'Neo-Marxism',
  'Bourgeois Philosophy',
  'Pre-Capitalist Modes',
  'Postmodernism',
  'Marxist Feminism',
];

const TERMS_PER_PAGE = 24;

interface IndexedGlossaryTerm {
  item: GlossaryTerm;
  slug: string;
  firstLetter: string;
  searchBlob: string;
}

const INDEXED_GLOSSARY: IndexedGlossaryTerm[] = [...glossary]
  .sort((a, b) => a.term.localeCompare(b.term))
  .map((item) => ({
    item,
    slug: getTermSlug(item.term),
    firstLetter: item.term.charAt(0).toUpperCase(),
    searchBlob: [
      item.term,
      item.definition,
      item.example,
      item.misconception || '',
      item.pattern,
      ...(item.theoryTags || []),
    ]
      .join(' ')
      .toLowerCase(),
  }));

interface GlossarySearchBoxProps {
  initialValue: string;
  onExecuteSearch: (query: string) => void;
  onClearSearch: () => void;
}

const GlossarySearchBox: React.FC<GlossarySearchBoxProps> = React.memo(
  ({ initialValue, onExecuteSearch, onClearSearch }) => {
    const [value, setValue] = useState(initialValue);

    useEffect(() => {
      setValue(initialValue);
    }, [initialValue]);

    return (
      <div className="glossary-search-box">
        <Search className="library-search-icon" />
        <input
          type="text"
          className="library-search-input"
          placeholder="Search glossary terms..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onExecuteSearch(value.trim());
          }}
          id="glossary-search-input"
        />
        {value && (
          <button
            className="glossary-search-clear-btn"
            onClick={() => {
              setValue('');
              onClearSearch();
            }}
            title="Clear search"
            type="button"
          >
            <X className="btn-small-icon" />
          </button>
        )}
        <button
          className="glossary-search-btn"
          onClick={() => onExecuteSearch(value.trim())}
          type="button"
          id="glossary-search-btn"
        >
          Search
        </button>
      </div>
    );
  }
);

interface GlossaryCardProps {
  entry: IndexedGlossaryTerm;
  isTarget: boolean;
  isCopied: boolean;
  onCopyLink: (term: string) => void;
  onSearchTerm?: (pattern: string, filterType?: 'all' | 'fulltext' | 'annotation' | 'summary') => void;
}

const GlossaryCard: React.FC<GlossaryCardProps> = React.memo(
  ({ entry, isTarget, isCopied, onCopyLink, onSearchTerm }) => {
    const { item, slug } = entry;

    return (
      <div
        id={`term-${slug}`}
        className={`glossary-card glass-panel card-hover-effect ${isTarget ? 'target-highlight' : ''}`}
      >
        <div className="glossary-card-header">
          <div>
            <h4 className="glossary-card-term">{item.term}</h4>
            {item.theoryTags && item.theoryTags.length > 0 && (
              <div className="glossary-card-tags">
                {item.theoryTags.map((tag) => (
                  <span key={tag} className="theory-tag-pill">
                    <Tag className="tag-icon" /> {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="glossary-card-action-btns">
            <CopyImageButton
              className="glossary-card-share-btn"
              id={`copy-img-${slug}`}
              onGenerateCanvas={() =>
                generateGlossaryCardCanvas({
                  term: item.term,
                  definition: item.definition,
                  example: item.example,
                  misconception: item.misconception,
                  theoryTags: item.theoryTags,
                })
              }
            />
            <button
              className="glossary-card-share-btn"
              onClick={() => onCopyLink(item.term)}
              title="Copy direct link to this term"
            >
              {isCopied ? (
                <>
                  <Check className="btn-small-icon text-gold" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <LinkIcon className="btn-small-icon" />
                  <span>Share Link</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="glossary-card-section definition-section">
          <span className="section-label summary-label">
            <Sparkles className="section-icon text-gold" /> Simplified Meaning
          </span>
          <FormattedText text={item.definition} paragraphClassName="glossary-card-text" />
        </div>

        <div className="glossary-card-section example-section glass-panel">
          <span className="section-label example-label">
            <Lightbulb className="section-icon text-amber" /> Example
          </span>
          <FormattedText text={item.example} paragraphClassName="glossary-card-text" />
        </div>

        <div className="glossary-card-section misconception-section glass-panel">
          <span className="section-label context-label">
            <HelpCircle className="section-icon text-crimson" /> Common Misconception
          </span>
          <FormattedText text={item.misconception} paragraphClassName="glossary-card-text text-muted-style" />
        </div>

        {onSearchTerm && (
          <div className="glossary-card-footer">
            <button
              className="glossary-find-books-btn"
              onClick={() => onSearchTerm(item.pattern, 'fulltext')}
              title={`Search all books for: ${item.pattern.split('|').join(', ')}`}
              id={`find-books-${slug}`}
            >
              <BookOpen className="btn-small-icon" />
              <span>Find in Books</span>
            </button>
            <button
              className="glossary-find-books-btn glossary-find-annotations-btn"
              onClick={() => onSearchTerm(item.pattern, 'annotation')}
              title={`Search all annotations for: ${item.pattern.split('|').join(', ')}`}
              id={`find-annotations-${slug}`}
            >
              <Sparkles className="btn-small-icon" />
              <span>Find in Annotations</span>
            </button>
          </div>
        )}
      </div>
    );
  }
);

interface GlossaryProps {
  onBack?: () => void;
  previousViewLabel?: string;
  onSearchTerm?: (pattern: string, filterType?: 'all' | 'fulltext' | 'annotation' | 'summary') => void;
}

export const Glossary: React.FC<GlossaryProps> = ({ onBack, previousViewLabel, onSearchTerm }) => {
  const [targetSlug, setTargetSlug] = useState<string | null>(null);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [selectedTheory, setSelectedTheory] = useState<'All' | TheoryTag>('All');
  const [appliedSearchQuery, setAppliedSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);

  const handleExecuteSearch = useCallback((query: string) => {
    setAppliedSearchQuery(query);
    setCurrentPage(1);
  }, []);

  const handleClearSearch = useCallback(() => {
    setAppliedSearchQuery('');
    setCurrentPage(1);
  }, []);

  const { filteredEntries, alphabet, letterFirstIndex } = useMemo(() => {
    const q = appliedSearchQuery.toLowerCase();
    const filtered = INDEXED_GLOSSARY.filter((entry) => {
      if (selectedTheory !== 'All' && !entry.item.theoryTags?.includes(selectedTheory)) {
        return false;
      }
      if (q && !entry.searchBlob.includes(q)) {
        return false;
      }
      return true;
    });

    const firstIndexMap: Record<string, number> = {};
    filtered.forEach((entry, idx) => {
      if (firstIndexMap[entry.firstLetter] === undefined) {
        firstIndexMap[entry.firstLetter] = idx;
      }
    });

    return {
      filteredEntries: filtered,
      alphabet: Object.keys(firstIndexMap).sort(),
      letterFirstIndex: firstIndexMap,
    };
  }, [selectedTheory, appliedSearchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredEntries.length / TERMS_PER_PAGE));

  const { pageGroupedTerms, pageAlphabet } = useMemo(() => {
    const safePage = Math.min(currentPage, totalPages);
    const start = (safePage - 1) * TERMS_PER_PAGE;
    const slice = filteredEntries.slice(start, start + TERMS_PER_PAGE);

    const grouped: Record<string, IndexedGlossaryTerm[]> = {};
    slice.forEach((entry) => {
      if (!grouped[entry.firstLetter]) {
        grouped[entry.firstLetter] = [];
      }
      grouped[entry.firstLetter].push(entry);
    });

    return {
      pageGroupedTerms: grouped,
      pageAlphabet: Object.keys(grouped).sort(),
    };
  }, [filteredEntries, currentPage, totalPages]);

  const handleSelectTheory = useCallback((theory: 'All' | TheoryTag) => {
    setSelectedTheory(theory);
    setCurrentPage(1);
  }, []);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleScrollToSection = useCallback(
    (letter: string) => {
      const idx = letterFirstIndex[letter];
      if (idx === undefined) return;
      const targetPage = Math.floor(idx / TERMS_PER_PAGE) + 1;
      if (targetPage !== currentPage) {
        setCurrentPage(targetPage);
      }
      setTimeout(() => {
        const element = document.getElementById(`glossary-section-${letter}`);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 40);
    },
    [letterFirstIndex, currentPage]
  );

  useEffect(() => {
    const scrollToTerm = () => {
      const pathname = window.location.pathname;
      let cleanSlug = '';
      if (pathname.startsWith('/glossary/') && pathname !== '/glossary') {
        cleanSlug = pathname.split('/glossary/')[1].split('/')[0];
      }
      if (!cleanSlug && window.location.hash) {
        cleanSlug = window.location.hash.replace('#term-', '').replace('#', '');
      }

      if (!cleanSlug) return;
      setTargetSlug(cleanSlug);

      const idx = INDEXED_GLOSSARY.findIndex((e) => e.slug === cleanSlug);
      if (idx !== -1) {
        setSelectedTheory('All');
        setAppliedSearchQuery('');
        setCurrentPage(Math.floor(idx / TERMS_PER_PAGE) + 1);
      }

      let attempts = 0;
      const tryScroll = () => {
        attempts++;
        const el = document.getElementById(`term-${cleanSlug}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else if (attempts < 6) {
          setTimeout(tryScroll, 80);
        }
      };

      tryScroll();
    };

    scrollToTerm();
    window.addEventListener('hashchange', scrollToTerm);
    window.addEventListener('navigate-to-glossary', scrollToTerm);
    return () => {
      window.removeEventListener('hashchange', scrollToTerm);
      window.removeEventListener('navigate-to-glossary', scrollToTerm);
    };
  }, []);

  const handleCopyLink = useCallback((term: string) => {
    const slug = getTermSlug(term);
    const url = `${window.location.origin}/glossary/${slug}`;
    window.history.pushState(null, '', `/glossary/${slug}`);
    navigator.clipboard.writeText(url);
    setCopiedSlug(slug);
    setTargetSlug(slug);
    setTimeout(() => setCopiedSlug(null), 2500);
  }, []);

  return (
    <div className="page-container glossary-page">
      <div className="glossary-layout-grid">
        {/* Left Sticky Sidebar */}
        <aside className="glossary-sidebar glass-panel">
          {onBack && (
            <div className="glossary-back-nav">
              <button className="glossary-back-btn glass-panel" onClick={onBack} id="glossary-back-btn">
                <ArrowLeft className="btn-small-icon" />
                <span>{previousViewLabel || 'Back to Previous Page'}</span>
              </button>
            </div>
          )}

          {/* Search Box (isolated state so typing never re-renders cards) */}
          <div className="sidebar-section">
            <GlossarySearchBox
              initialValue={appliedSearchQuery}
              onExecuteSearch={handleExecuteSearch}
              onClearSearch={handleClearSearch}
            />
          </div>

          {/* Alphabet Jumping Menu */}
          {alphabet.length > 0 && (
            <div className="sidebar-section alphabet-section">
              <span className="alphabet-label">Jump to Letter:</span>
              <div className="alphabet-links-grid">
                {alphabet.map((letter) => (
                  <button
                    key={letter}
                    onClick={() => handleScrollToSection(letter)}
                    className="alphabet-link-btn"
                  >
                    {letter}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Theoretical Framework Filter */}
          <div className="sidebar-section">
            <div className="filter-bar-header">
              <Tag className="filter-icon" />
              <span>Theoretical Framework:</span>
            </div>
            <div className="filter-pills-row">
              {THEORY_OPTIONS.map((theory) => (
                <button
                  key={theory}
                  className={`filter-pill-btn ${selectedTheory === theory ? 'active' : ''}`}
                  onClick={() => handleSelectTheory(theory)}
                >
                  {theory}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Main Content */}
        <main className="glossary-main-content">
          {/* Header Stats Bar */}
          <div className="glossary-header-bar glass-panel">
            <span className="glossary-count-badge">
              Showing <strong>{filteredEntries.length}</strong> term{filteredEntries.length !== 1 ? 's' : ''}
              {selectedTheory !== 'All' ? ` in ${selectedTheory}` : ''}
              {appliedSearchQuery ? ` matching "${appliedSearchQuery}"` : ''}
            </span>
            {(appliedSearchQuery || selectedTheory !== 'All') && (
              <button
                className="glossary-reset-filters-btn"
                onClick={() => {
                  handleClearSearch();
                  setSelectedTheory('All');
                }}
              >
                Reset Filters
              </button>
            )}
          </div>

          {/* Glossary Sections List */}
          <div className="glossary-sections-container">
            {pageAlphabet.length === 0 ? (
              <div className="glossary-empty-state glass-panel" style={{ textAlign: 'center', padding: '40px 20px' }}>
                <h3>No matching glossary terms found</h3>
                <p style={{ margin: '8px 0 16px', color: 'var(--text-secondary)' }}>
                  No terms match your current search "{appliedSearchQuery}" or active theoretical framework filter.
                </p>
                <button
                  className="nav-footer-btn"
                  onClick={() => {
                    handleClearSearch();
                    setSelectedTheory('All');
                  }}
                  style={{ margin: '0 auto' }}
                >
                  Reset Search &amp; Filters
                </button>
              </div>
            ) : (
              pageAlphabet.map((letter) => (
                <div key={letter} id={`glossary-section-${letter}`} className="glossary-section">
                  <h3 className="glossary-section-letter">{letter}</h3>

                  <div className="glossary-cards-grid">
                    {pageGroupedTerms[letter].map((entry) => (
                      <GlossaryCard
                        key={entry.item.term}
                        entry={entry}
                        isTarget={targetSlug === entry.slug}
                        isCopied={copiedSlug === entry.slug}
                        onCopyLink={handleCopyLink}
                        onSearchTerm={onSearchTerm}
                      />
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="pagination-bar glass-panel" style={{ marginTop: '24px' }}>
              <button
                className="nav-footer-btn"
                onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                id="glossary-prev-page-btn"
              >
                <ChevronLeft className="btn-small-icon" />
                <span>Previous</span>
              </button>

              <span className="page-indicator">
                Page <strong>{currentPage}</strong> of {totalPages}
              </span>

              <PageJumpControl
                currentPage={currentPage}
                totalPages={totalPages}
                idPrefix="glossary-page-jump"
                onJump={handlePageChange}
              />

              <button
                className="nav-footer-btn"
                onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                id="glossary-next-page-btn"
              >
                <span>Next</span>
                <ChevronRight className="btn-small-icon" />
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
