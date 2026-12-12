import React, { useState, useMemo, useEffect } from 'react';
import { BookCard } from '../components/BookCard';
import { PageJumpControl } from '../components/PageJumpControl';
import type { Book } from '../components/BookCard';
import { DocumentHead } from '../components/DocumentHead';
import { Search, Scale, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';

interface CritiqueProps {
  books: Book[];
  onSelectBook: (id: string) => void;
  progressMap: Record<string, 'not-started' | 'reading' | 'completed'>;
}

const BOOKS_PER_PAGE = 6;

export const Critique: React.FC<CritiqueProps> = ({
  books,
  onSelectBook,
  progressMap,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterAuthor, setFilterAuthor] = useState<string>('All');
  const [filterYear, setFilterYear] = useState<string>('All');
  const [filterIdeology, setFilterIdeology] = useState<string>('All');
  const [filterDifficulty, setFilterDifficulty] = useState<string>('All');
  const [currentPage, setCurrentPage] = useState<number>(1);

  const authors = useMemo(() => {
    const set = new Set<string>();
    books.forEach((b) => set.add(b.author));
    return ['All', ...Array.from(set).sort()];
  }, [books]);

  const years = useMemo(() => {
    const set = new Set<string>();
    books.forEach((b) => set.add(b.year));
    return ['All', ...Array.from(set).sort()];
  }, [books]);

  const ideologies = useMemo(() => {
    const set = new Set<string>();
    books.forEach((b) => {
      const ideology = b.ideology || b.subject;
      if (ideology) set.add(ideology);
    });
    return ['All', ...Array.from(set).sort()];
  }, [books]);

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
      const q = searchQuery.trim().toLowerCase();
      if (q) {
        const matchesSearch =
          book.title.toLowerCase().includes(q) ||
          book.author.toLowerCase().includes(q) ||
          book.year.toLowerCase().includes(q) ||
          (book.ideology || book.subject || '').toLowerCase().includes(q) ||
          book.shortDescription.toLowerCase().includes(q);
        if (!matchesSearch) return false;
      }

      if (filterAuthor !== 'All' && book.author !== filterAuthor) {
        return false;
      }

      if (filterYear !== 'All' && book.year !== filterYear) {
        return false;
      }

      if (filterIdeology !== 'All') {
        const bIdeology = book.ideology || book.subject || '';
        if (bIdeology !== filterIdeology) return false;
      }

      if (filterDifficulty !== 'All' && book.difficulty !== filterDifficulty) {
        return false;
      }

      return true;
    });
  }, [books, searchQuery, filterAuthor, filterYear, filterIdeology, filterDifficulty]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filterAuthor, filterYear, filterIdeology, filterDifficulty]);

  const totalPages = Math.max(1, Math.ceil(filteredBooks.length / BOOKS_PER_PAGE));

  const paginatedBooks = useMemo(() => {
    const start = (currentPage - 1) * BOOKS_PER_PAGE;
    return filteredBooks.slice(start, start + BOOKS_PER_PAGE);
  }, [filteredBooks, currentPage]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    filterAuthor !== 'All' ||
    filterYear !== 'All' ||
    filterIdeology !== 'All' ||
    filterDifficulty !== 'All';

  const resetFilters = () => {
    setSearchQuery('');
    setFilterAuthor('All');
    setFilterYear('All');
    setFilterIdeology('All');
    setFilterDifficulty('All');
  };

  return (
    <div className="page-container library-page">
      <DocumentHead
        title="Critique"
        description="Study non-Marxist, anarchist, revisionist, postmodernist, and bourgeois reference texts annotated from a Marxist-Leninist standpoint."
      />

      {/* Filter and Search Container */}
      <section className="library-search-filter-wrapper glass-panel">
        <div className="library-search-box">
          <Search className="library-search-icon" />
          <input
            type="text"
            className="library-search-input"
            placeholder="Search critique works by title, author, year, ideology, or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            id="critique-search-input"
          />
        </div>

        <div className="library-filter-groups">
          <div className="filter-group">
            <span className="filter-group-label">Author</span>
            <select
              className="filter-select"
              value={filterAuthor}
              onChange={(e) => setFilterAuthor(e.target.value)}
              id="critique-filter-author-select"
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
              id="critique-filter-year-select"
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y === 'All' ? 'All Years' : y}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <span className="filter-group-label">Ideology</span>
            <select
              className="filter-select"
              value={filterIdeology}
              onChange={(e) => setFilterIdeology(e.target.value)}
              id="critique-filter-ideology-select"
            >
              {ideologies.map((id) => (
                <option key={id} value={id}>
                  {id === 'All' ? 'All Ideologies' : id}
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
              id="critique-filter-difficulty-select"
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
              id="critique-reset-filters-btn"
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
            <Scale className="empty-icon" style={{ width: '48px', height: '48px', margin: '0 auto 16px', opacity: 0.5 }} />
            <h3>No matching critique works found</h3>
            <p style={{ margin: '8px 0 20px', color: 'var(--text-secondary)' }}>
              {books.length === 0
                ? 'No reference works have been added to the Critique section yet.'
                : 'No reference works match your current search query or active filter selections.'}
            </p>
            {hasActiveFilters && (
              <button className="nav-footer-btn" onClick={resetFilters} style={{ margin: '0 auto' }}>
                Clear All Filters
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="library-grid">
              {paginatedBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  progress={progressMap[book.id] || 'not-started'}
                  topicTags={book.ideology ? [book.ideology] : []}
                  onSelect={onSelectBook}
                />
              ))}
            </div>

            {filteredBooks.length > BOOKS_PER_PAGE && (
              <div className="pagination-wrapper glass-panel">
                <span className="pagination-info">
                  Showing <strong>{(currentPage - 1) * BOOKS_PER_PAGE + 1}</strong> to{' '}
                  <strong>{Math.min(currentPage * BOOKS_PER_PAGE, filteredBooks.length)}</strong> of{' '}
                  <strong>{filteredBooks.length}</strong> volumes
                </span>
                <div className="pagination-controls">
                  <button
                    className="pagination-btn nav-btn"
                    disabled={currentPage === 1}
                    onClick={() => {
                      setCurrentPage((p) => Math.max(1, p - 1));
                      window.scrollTo({ top: 150, behavior: 'smooth' });
                    }}
                    id="critique-pagination-prev-btn"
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
                              window.scrollTo({ top: 150, behavior: 'smooth' });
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
                      window.scrollTo({ top: 150, behavior: 'smooth' });
                    }}
                    id="critique-pagination-next-btn"
                  >
                    Next <ChevronRight className="btn-icon" />
                  </button>

                  <PageJumpControl
                    currentPage={currentPage}
                    totalPages={totalPages}
                    idPrefix="critique-page-jump"
                    onJump={(page) => {
                      setCurrentPage(page);
                      window.scrollTo({ top: 150, behavior: 'smooth' });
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
