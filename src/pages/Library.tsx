import React, { useState, useMemo, useEffect } from 'react';
import { BookCard } from '../components/BookCard';
import { PageJumpControl } from '../components/PageJumpControl';
import type { Book } from '../components/BookCard';
import { Search, BookOpen, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';

interface LibraryProps {
  books: Book[];
  onSelectBook: (id: string) => void;
  progressMap: Record<string, 'not-started' | 'reading' | 'completed'>;
  topicCategories?: string[];
  topicBookMap?: Record<string, Set<string>>;
  bookTopicsMap?: Record<string, string[]>;
}

const BOOKS_PER_PAGE = 6;

export const Library: React.FC<LibraryProps> = ({
  books,
  onSelectBook,
  progressMap,
  topicCategories = [],
  topicBookMap = {},
  bookTopicsMap = {},
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterAuthor, setFilterAuthor] = useState<string>('All');
  const [filterYear, setFilterYear] = useState<string>('All');
  const [filterTag, setFilterTag] = useState<string>('All');
  const [filterDifficulty, setFilterDifficulty] = useState<string>('All');
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Dynamically extract unique filter options
  const authors = useMemo(() => {
    const set = new Set<string>();
    books.forEach((b) => {
      const normalized = b.author.replace(/V\.\s+I\./g, 'V.I.');
      set.add(normalized);
    });
    return ['All', ...Array.from(set)];
  }, [books]);

  const years = useMemo(() => {
    const set = new Set<string>();
    books.forEach((b) => set.add(b.year));
    return ['All', ...Array.from(set).sort()];
  }, [books]);

  const tags = useMemo(() => {
    return ['All', ...topicCategories];
  }, [topicCategories]);

  const difficulties = useMemo(() => {
    const order = [
      'Beginner',
      'Introductory',
      'Easy',
      'Easy-Medium',
      'Intermediate',
      'Medium',
      'Medium-Hard',
      'Hard',
      'Advanced',
    ];
    const set = new Set<string>();
    books.forEach((b) => {
      if (b.difficulty) set.add(b.difficulty);
    });
    const sorted = Array.from(set).sort((a, b) => {
      const idxA = order.indexOf(a);
      const idxB = order.indexOf(b);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.localeCompare(b);
    });
    return ['All', ...sorted];
  }, [books]);

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      // Search Query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = book.title.toLowerCase().includes(query);
        const matchesAuthor = book.author.toLowerCase().includes(query);
        const matchesDesc = book.shortDescription.toLowerCase().includes(query);
        const matchesSubject = book.subject?.toLowerCase().includes(query) ?? false;
        const matchesTags =
          bookTopicsMap[book.id]?.some((t) => t.toLowerCase().includes(query)) ?? false;
        const matchesYear = book.year.includes(query);

        if (!matchesTitle && !matchesAuthor && !matchesDesc && !matchesSubject && !matchesTags && !matchesYear) {
          return false;
        }
      }

      // Author filter
      if (filterAuthor !== 'All') {
        const normBookAuthor = book.author.replace(/V\.\s+I\./g, 'V.I.');
        if (normBookAuthor !== filterAuthor) {
          return false;
        }
      }

      // Year filter
      if (filterYear !== 'All' && book.year !== filterYear) {
        return false;
      }

      // Subject / Topic annotation filter
      if (filterTag !== 'All') {
        const matchingBookIds = topicBookMap[filterTag];
        if (!matchingBookIds || !matchingBookIds.has(book.id)) {
          return false;
        }
      }

      // Difficulty filter
      if (filterDifficulty !== 'All' && book.difficulty !== filterDifficulty) {
        return false;
      }

      return true;
    });
  }, [books, searchQuery, filterAuthor, filterYear, filterTag, filterDifficulty, topicBookMap, bookTopicsMap]);

  // Reset to page 1 whenever any filter or search query changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filterAuthor, filterYear, filterTag, filterDifficulty]);

  const totalPages = Math.max(1, Math.ceil(filteredBooks.length / BOOKS_PER_PAGE));

  const paginatedBooks = useMemo(() => {
    const start = (currentPage - 1) * BOOKS_PER_PAGE;
    return filteredBooks.slice(start, start + BOOKS_PER_PAGE);
  }, [filteredBooks, currentPage]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    filterAuthor !== 'All' ||
    filterYear !== 'All' ||
    filterTag !== 'All' ||
    filterDifficulty !== 'All';

  const resetFilters = () => {
    setSearchQuery('');
    setFilterAuthor('All');
    setFilterYear('All');
    setFilterTag('All');
    setFilterDifficulty('All');
  };

  return (
    <div className="page-container library-page">
      <section className="library-hero glass-panel">
        <div className="hero-text-content">
          <h2 className="hero-title">Marxist Theory, Simplified</h2>
          <div className="hero-separator" />
          <p className="hero-subtitle">
            Read classic Marxist texts, definitions, and key topics: annotated with clear line notes and historical context.
          </p>
        </div>
        <div className="hero-stats">
          <div className="stat-card glass-panel">
            <span className="stat-value">{books.length}</span>
            <span className="stat-label">Volumes</span>
          </div>
          <div className="stat-card glass-panel">
            <span className="stat-value">
              {Object.values(progressMap).filter((p) => p === 'completed').length}
            </span>
            <span className="stat-label">Completed</span>
          </div>
        </div>
      </section>

      {/* Filter and Search Container */}
      <section className="library-search-filter-wrapper glass-panel">
        {/* Search Bar */}
        <div className="library-search-box">
          <Search className="library-search-icon" />
          <input
            type="text"
            className="library-search-input"
            placeholder="Search books by title, author, year, subject, or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            id="library-search-input"
          />
        </div>

        {/* Filter Controls */}
        <div className="library-filter-groups">
          <div className="filter-group">
            <span className="filter-group-label">Author</span>
            <select
              className="filter-select"
              value={filterAuthor}
              onChange={(e) => setFilterAuthor(e.target.value)}
              id="filter-author-select"
            >
              {authors.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <span className="filter-group-label">Year Published</span>
            <select
              className="filter-select"
              value={filterYear}
              onChange={(e) => setFilterYear(e.target.value)}
              id="filter-year-select"
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y === 'All' ? 'All Years' : y}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <span className="filter-group-label">Subject / Tag</span>
            <select
              className="filter-select"
              value={filterTag}
              onChange={(e) => setFilterTag(e.target.value)}
              id="filter-tag-select"
            >
              {tags.map((t) => (
                <option key={t} value={t}>
                  {t === 'All' ? 'All Subjects' : t}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <span className="filter-group-label">Difficulty</span>
            <select
              className="filter-select"
              value={filterDifficulty}
              onChange={(e) => setFilterDifficulty(e.target.value)}
              id="filter-difficulty-select"
            >
              {difficulties.map((d) => (
                <option key={d} value={d}>
                  {d === 'All' ? 'All Difficulties' : d}
                </option>
              ))}
            </select>
          </div>

          {hasActiveFilters && (
            <button
              className="reset-filters-btn"
              onClick={resetFilters}
              id="reset-filters-btn"
              title="Reset search and filters"
            >
              <RotateCcw className="btn-small-icon" /> Reset
            </button>
          )}
        </div>
      </section>

      <main className="library-grid-container">
        {filteredBooks.length === 0 ? (
          <div className="library-empty glass-panel" style={{ padding: '40px 20px', textAlign: 'center' }}>
            <BookOpen className="empty-icon" style={{ width: '48px', height: '48px', margin: '0 auto 16px', opacity: 0.5 }} />
            <h3>No matching books found</h3>
            <p style={{ margin: '8px 0 20px', color: 'var(--text-secondary)' }}>
              No volumes in the archive match your current search query or active filter selections.
            </p>
            <button className="nav-footer-btn" onClick={resetFilters} style={{ margin: '0 auto' }}>
              Clear All Filters
            </button>
          </div>
        ) : (
          <>
            <div className="library-grid">
              {paginatedBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  progress={progressMap[book.id] || 'not-started'}
                  topicTags={bookTopicsMap[book.id] || []}
                  onSelect={onSelectBook}
                />
              ))}
            </div>

            {filteredBooks.length > BOOKS_PER_PAGE && (
              <div className="pagination-wrapper glass-panel">
                <span className="pagination-info">
                  Showing <strong>{(currentPage - 1) * BOOKS_PER_PAGE + 1}</strong> – <strong>{Math.min(currentPage * BOOKS_PER_PAGE, filteredBooks.length)}</strong> of <strong>{filteredBooks.length}</strong> volumes
                </span>
                <div className="pagination-controls">
                  <button
                    className="pagination-btn nav-btn"
                    disabled={currentPage === 1}
                    onClick={() => {
                      setCurrentPage((p) => Math.max(1, p - 1));
                      window.scrollTo({ top: 250, behavior: 'smooth' });
                    }}
                    id="pagination-prev-btn"
                  >
                    <ChevronLeft className="btn-icon" /> Prev
                  </button>

                  <div className="pagination-pages">
                    {(() => {
                      const items: Array<number | 'ellipsis-left' | 'ellipsis-right'> = [];
                      if (totalPages <= 7) {
                        for (let i = 1; i <= totalPages; i++) items.push(i);
                      } else {
                        items.push(1);
                        if (currentPage > 3) items.push('ellipsis-left');
                        const start = Math.max(2, currentPage - 1);
                        const end = Math.min(totalPages - 1, currentPage + 1);
                        for (let i = start; i <= end; i++) items.push(i);
                        if (currentPage < totalPages - 2) items.push('ellipsis-right');
                        items.push(totalPages);
                      }
                      return items.map((item) =>
                        typeof item === 'string' ? (
                          <span key={item} className="pagination-ellipsis" aria-hidden="true">
                            ...
                          </span>
                        ) : (
                          <button
                            key={item}
                            className={`pagination-num-btn ${currentPage === item ? 'active' : ''}`}
                            onClick={() => {
                              setCurrentPage(item);
                              window.scrollTo({ top: 250, behavior: 'smooth' });
                            }}
                          >
                            {item}
                          </button>
                        )
                      );
                    })()}
                  </div>

                  <button
                    className="pagination-btn nav-btn"
                    disabled={currentPage === totalPages}
                    onClick={() => {
                      setCurrentPage((p) => Math.min(totalPages, p + 1));
                      window.scrollTo({ top: 250, behavior: 'smooth' });
                    }}
                    id="pagination-next-btn"
                  >
                    Next <ChevronRight className="btn-icon" />
                  </button>

                  <PageJumpControl
                    currentPage={currentPage}
                    totalPages={totalPages}
                    idPrefix="library-page-jump"
                    onJump={(page) => {
                      setCurrentPage(page);
                      window.scrollTo({ top: 250, behavior: 'smooth' });
                    }}
                  />
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};
