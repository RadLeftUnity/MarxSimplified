import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { BookOpen, ArrowRight, Clock, BarChart3 } from 'lucide-react';
import type { Book } from '../components/BookCard';
import { getAuthorImageUrl } from '../utils/authorImage';

interface BookAliasEntry {
  alias: string;
  book: Book;
  caseSensitive: boolean;
}

let registeredBooks: Book[] = [];
let booksVersion = 0;
let aliasEntries: BookAliasEntry[] = [];
let aliasMapExact = new Map<string, Book>();
let aliasMapLower = new Map<string, Book>();
let compiledBookRegex: RegExp | null = null;

// Single-word generic political terms that happen to be book titles (avoid false positives in prose)
const EXCLUDED_SINGLE_WORD_TITLES = new Set(['fascism', 'blancism']);

// Short/common phrases that should only match when Title Cased
const CASE_SENSITIVE_ALIASES = new Set([
  'on practice',
  'on authority',
  'on cooperation',
  'on contradiction',
  'our revolution',
  'red love',
  'a great love',
  'combat liberalism',
  'to the rural poor',
  'on guerrilla warfare',
  'guerrilla warfare: a method',
  'on revolutionary medicine',
]);

// Helpful short/alternate aliases for widely referenced works
const EXTRA_ALIASES: Record<string, string[]> = {
  'das-kapital-vol-1': [
    'Das Kapital',
    'Capital, Volume 1',
    'Capital: Volume 1',
    'Capital, Vol. 1',
    'Capital Vol. 1',
    'Capital Volume 1',
  ],
  'das-kapital-vol-2': [
    'Capital, Volume 2',
    'Capital: Volume 2',
    'Capital, Vol. 2',
    'Capital Vol. 2',
    'Capital Volume 2',
  ],
  'das-kapital-vol-3': [
    'Capital, Volume 3',
    'Capital: Volume 3',
    'Capital, Vol. 3',
    'Capital Vol. 3',
    'Capital Volume 3',
  ],
  'left-wing-communism': [
    'Left-Wing Communism: an Infantile Disorder',
    'Left-Wing Communism',
  ],
  'left-wing-childishness': [
    'Left-Wing Childishness and the Petty-Bourgeois Mentality',
    'Left-Wing Childishness',
  ],
  'anti-duhring': ['Anti-Dühring', 'Anti-Duhring'],
  'eighteenth-brumaire': ['Eighteenth Brumaire', '18th Brumaire'],
  'gotha-programme': ['Critique of the Gotha Program'],
  'what-is-to-be-done': ['What Is to Be Done?', 'What is to be Done?'],
  'neo-colonialism': ['Neocolonialism, the Last Stage of Imperialism'],
};

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function getBooksVersion(): number {
  return booksVersion;
}

export function registerBooks(books: Book[]): void {
  registeredBooks = books;
  booksVersion += 1;

  const entries: BookAliasEntry[] = [];
  const seenAliases = new Set<string>();
  aliasMapExact = new Map();
  aliasMapLower = new Map();

  const addAlias = (rawAlias: string, book: Book) => {
    const alias = rawAlias.trim();
    if (!alias) return;
    const lower = alias.toLowerCase();
    if (EXCLUDED_SINGLE_WORD_TITLES.has(lower)) return;
    if (seenAliases.has(lower)) return;
    seenAliases.add(lower);

    const wordCount = alias.split(/\s+/).length;
    const caseSensitive = wordCount <= 3 || CASE_SENSITIVE_ALIASES.has(lower);
    entries.push({ alias, book, caseSensitive });
    aliasMapExact.set(alias, book);
    if (!caseSensitive) {
      aliasMapLower.set(lower, book);
    }
  };

  for (const book of books) {
    addAlias(book.title, book);

    // Also allow omitting leading "The " for multi-word titles (e.g. "Communist Manifesto", "State and Revolution")
    if (book.title.startsWith('The ')) {
      const withoutThe = book.title.slice(4).trim();
      if (withoutThe.split(/\s+/).length >= 2) {
        addAlias(withoutThe, book);
      }
    }

    const extras = EXTRA_ALIASES[book.id];
    if (extras) {
      for (const extra of extras) {
        addAlias(extra, book);
      }
    }
  }

  // Match longest title/alias first
  entries.sort((a, b) => b.alias.length - a.alias.length);
  aliasEntries = entries;

  if (entries.length === 0) {
    compiledBookRegex = null;
    return;
  }

  const pattern = entries.map((e) => escapeRegex(e.alias)).join('|');
  // Use word-start boundary and non-word end boundary so titles ending in '?' still match
  compiledBookRegex = new RegExp(`(?<!\\w)(${pattern})(?!\\w)`, 'gi');
}

function navigateToBook(bookId: string) {
  window.history.pushState(null, '', `/books/${bookId}`);
  window.dispatchEvent(new CustomEvent('navigate-to-book', { detail: { bookId } }));
}

export const BookReferenceWord: React.FC<{ part: string; book: Book }> = ({ part, book }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number; side: 'right' | 'left'; arrowY: number } | null>(null);
  const targetRef = useRef<HTMLSpanElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearCloseTimer();
  }, []);

  const updatePosition = () => {
    if (!targetRef.current) return;
    const rect = targetRef.current.getBoundingClientRect();
    const tooltipWidth = 390;
    const estimatedHeight = 250;
    const gap = 14;

    const spaceOnRight = window.innerWidth - rect.right - gap - 16;
    const spaceOnLeft = rect.left - gap - 16;

    let side: 'right' | 'left';
    if (spaceOnRight >= tooltipWidth) {
      side = 'right';
    } else if (spaceOnLeft >= tooltipWidth) {
      side = 'left';
    } else {
      side = spaceOnRight >= spaceOnLeft ? 'right' : 'left';
    }

    let left: number;
    if (side === 'right') {
      left = rect.right + gap;
      if (left + tooltipWidth > window.innerWidth - 12) {
        left = Math.max(12, window.innerWidth - tooltipWidth - 12);
      }
    } else {
      left = rect.left - tooltipWidth - gap;
      if (left < 12) {
        left = 12;
      }
    }

    const wordCenterY = rect.top + rect.height / 2;
    const preferredTop = wordCenterY - 60;
    const maxTop = Math.max(16, window.innerHeight - estimatedHeight - 16);
    const clampedTop = Math.max(16, Math.min(maxTop, preferredTop));

    const rawArrowY = wordCenterY - clampedTop;
    const arrowY = Math.max(20, Math.min(estimatedHeight - 20, rawArrowY));

    setCoords({ top: clampedTop, left, side, arrowY });
  };

  const openPopup = () => {
    clearCloseTimer();
    updatePosition();
    setIsHovered(true);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setIsHovered(false);
    }, 140);
  };

  const authorImageUrl = getAuthorImageUrl(book.author);

  return (
    <>
      <span
        ref={targetRef}
        className="book-ref-highlight"
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
          setIsHovered(false);
          navigateToBook(book.id);
        }}
        onMouseEnter={openPopup}
        onMouseLeave={scheduleClose}
        title={`Open "${book.title}" in Library`}
      >
        {part}
      </span>
      {isHovered &&
        coords &&
        createPortal(
          <div
            className={`tooltip-balloon book-ref-tooltip glass-panel portal-tooltip pop-side-${coords.side}`}
            style={{
              position: 'fixed',
              top: `${coords.top}px`,
              left: `${coords.left}px`,
              bottom: 'auto',
              transform: 'none',
              maxHeight: 'calc(100vh - 32px)',
              overflowY: 'auto',
              zIndex: 99999,
              opacity: 1,
              visibility: 'visible',
              pointerEvents: 'auto',
              ['--arrow-y' as string]: `${coords.arrowY}px`,
            }}
            onMouseEnter={openPopup}
            onMouseLeave={scheduleClose}
          >
            <span className="tooltip-balloon-label">
              <BookOpen className="section-icon text-gold" /> In the Library
            </span>

            <div className="book-ref-popup-body">
              <div
                className="book-cover book-ref-mini-cover"
                style={{ background: book.coverGradient }}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsHovered(false);
                  navigateToBook(book.id);
                }}
              >
                {authorImageUrl && (
                  <img
                    src={authorImageUrl}
                    alt={book.author}
                    className="book-cover-author-overlay"
                  />
                )}
                <span className="book-cover-star">★</span>
                <div className="book-cover-title">{book.title}</div>
                <div className="book-cover-author">{book.author}</div>
              </div>

              <div className="book-ref-popup-info">
                <h4 className="book-ref-popup-title">{book.title}</h4>
                <p className="book-ref-popup-author">
                  By {book.author} • {book.year}
                </p>

                <div className="book-ref-popup-badges">
                  <span className="book-ref-badge">
                    <BarChart3 className="book-ref-badge-icon" /> {book.difficulty}
                  </span>
                  <span className="book-ref-badge">
                    <Clock className="book-ref-badge-icon" /> {book.readingTime}
                  </span>
                </div>

                <p className="book-ref-popup-desc">{book.shortDescription}</p>
              </div>
            </div>

            <button
              type="button"
              className="book-ref-open-btn"
              onClick={(e) => {
                e.stopPropagation();
                setIsHovered(false);
                navigateToBook(book.id);
              }}
            >
              <span>Jump to Book in Library</span>
              <ArrowRight className="book-ref-arrow-icon" />
            </button>
          </div>,
          document.body
        )}
    </>
  );
};

export function renderTextWithBookReferences(
  text: string,
  renderPlainSegment: (segment: string) => React.ReactNode
): React.ReactNode {
  if (!text) return null;
  if (!compiledBookRegex || registeredBooks.length === 0) {
    return renderPlainSegment(text);
  }

  compiledBookRegex.lastIndex = 0;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = compiledBookRegex.exec(text)) !== null) {
    const matchedText = match[0];
    const matchStart = match.index;
    const matchEnd = matchStart + matchedText.length;

    const matchedBook =
      aliasMapExact.get(matchedText) || aliasMapLower.get(matchedText.toLowerCase());

    if (!matchedBook) {
      // Check case-sensitive entry fallback if exact casing differed slightly
      const entry = aliasEntries.find(
        (e) =>
          e.alias.toLowerCase() === matchedText.toLowerCase() &&
          (!e.caseSensitive || e.alias === matchedText)
      );
      if (!entry) {
        continue;
      }
      if (matchStart > lastIndex) {
        nodes.push(
          <React.Fragment key={`plain-${lastIndex}`}>
            {renderPlainSegment(text.slice(lastIndex, matchStart))}
          </React.Fragment>
        );
      }
      nodes.push(
        <BookReferenceWord key={`book-${matchStart}`} part={matchedText} book={entry.book} />
      );
      lastIndex = matchEnd;
      continue;
    }

    if (matchStart > lastIndex) {
      nodes.push(
        <React.Fragment key={`plain-${lastIndex}`}>
          {renderPlainSegment(text.slice(lastIndex, matchStart))}
        </React.Fragment>
      );
    }
    nodes.push(
      <BookReferenceWord key={`book-${matchStart}`} part={matchedText} book={matchedBook} />
    );
    lastIndex = matchEnd;
  }

  if (lastIndex === 0) {
    return renderPlainSegment(text);
  }

  if (lastIndex < text.length) {
    nodes.push(
      <React.Fragment key={`plain-${lastIndex}`}>
        {renderPlainSegment(text.slice(lastIndex))}
      </React.Fragment>
    );
  }

  return nodes;
}
