import React from 'react';
import { ArrowLeft, BookOpen, BookMarked, Key, History, ChevronRight, ExternalLink, Sparkles } from 'lucide-react';
import { FormattedText } from '../components/FormattedText';
import { getAuthorImageUrl, getAuthorCoverGradient, findVisibleAuthorProfile } from '../utils/authorImage';
import { CopyImageButton } from '../components/CopyImageButton';
import { generateBookCardCanvas } from '../utils/shareCardCanvas';

export interface Chapter {
  id: string;
  title: string;
  textFile: string;
  annotationFile: string;
  summaryFile?: string;
}

export interface BookDetail {
  id: string;
  title: string;
  author: string;
  year: string;
  difficulty: string;
  readingTime: string;
  coverGradient: string;
  context: string;
  keyTakeaways: string[];
  chapters: Chapter[];
  relatesToToday?: string;
  marxistsOrgUrl?: string;
  subject?: string;
  tags?: string[];
  ideology?: string;
  isCritique?: boolean;
  suggestedReads?: SuggestedReadItem[];
}

export interface SuggestedReadItem {
  title: string;
  author: string;
  bookId: string;
  chapterId?: string;
  annotationId?: string;
  topicSlug?: string;
  reason: string;
}

interface BookSummaryProps {
  book: BookDetail;
  onBack: () => void;
  onStartReading: (chapterId: string) => void;
  onStartSimplifiedReading?: (chapterId?: string) => void;
  onSelectSuggestedRead?: (item: SuggestedReadItem) => void;
  onSelectAuthor?: (authorId: string) => void;
}

export const BookSummary: React.FC<BookSummaryProps> = ({
  book,
  onBack,
  onStartReading,
  onStartSimplifiedReading,
  onSelectSuggestedRead,
  onSelectAuthor,
}) => {
  const authorImageUrl = getAuthorImageUrl(book.author);
  const matchedAuthor = !book.isCritique ? findVisibleAuthorProfile(book.author) : undefined;

  return (
    <div className="page-container summary-page">
      <button className="back-link-btn" onClick={onBack}>
        <ArrowLeft className="back-icon" /> {book.isCritique ? 'Back to Critique' : 'Back to Library'}
      </button>

      <section className="summary-hero-row">
        <div className="summary-hero-cover">
          <div className="book-cover" style={{ background: book.coverGradient }}>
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
        </div>

        <div className="summary-hero-info">
          <div className="info-meta-row">
            <span className="difficulty-badge">{book.difficulty}</span>
            {book.subject && <span className="subject-badge">{book.subject}</span>}
            <span className="reading-time-meta">{book.readingTime}</span>
            <span className="year-meta">Published {book.year}</span>
          </div>
          <h2 className="summary-book-title">{book.title}</h2>
          {matchedAuthor && onSelectAuthor ? (
            <p className="summary-book-author">
              By{' '}
              <button
                type="button"
                className="summary-book-author-link"
                onClick={() => onSelectAuthor(matchedAuthor.id)}
              >
                {book.author}
              </button>
            </p>
          ) : (
            <p className="summary-book-author">By {book.author}</p>
          )}

          <div className="summary-action-btns-row">
            <button
              className="summary-primary-btn full-text-mode-btn"
              onClick={() => onStartReading(book.chapters[0]?.id || '')}
              id="hero-start-reading-btn"
            >
              <BookOpen className="btn-small-icon" /> Read Full Text
            </button>
            {onStartSimplifiedReading && (
              <button
                className="summary-secondary-btn simplified-mode-btn"
                onClick={() => onStartSimplifiedReading()}
                id="hero-start-simplified-btn"
              >
                <Sparkles className="btn-small-icon text-gold" /> Simplified Version
              </button>
            )}
            <CopyImageButton
              className="summary-secondary-btn"
              id="hero-copy-image-btn"
              onGenerateCanvas={() =>
                generateBookCardCanvas({
                  title: book.title,
                  author: book.author,
                  year: book.year,
                  difficulty: book.difficulty,
                  readingTime: book.readingTime,
                  subject: book.subject,
                  context: book.context,
                  keyTakeaways: book.keyTakeaways,
                  coverGradient: book.coverGradient,
                  authorImageUrl,
                })
              }
            />
          </div>

          {book.marxistsOrgUrl && (
            <a 
              href={book.marxistsOrgUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="marxists-org-link-btn"
            >
              <ExternalLink className="btn-small-icon" /> Read Original
            </a>
          )}
        </div>
      </section>

      <main className="summary-content-grid">
        <div className="summary-main-column">
          <section className="summary-card glass-panel">
            <h3 className="card-section-title">
              <History className="card-section-icon text-crimson" /> Historical Context
            </h3>
            <FormattedText text={book.context} paragraphClassName="context-text-paragraph" />
          </section>

          <section className="summary-card glass-panel">
            <h3 className="card-section-title">
              <Key className="card-section-icon text-gold" /> Key Takeaways
            </h3>
            <ul className="takeaways-list">
              {book.keyTakeaways.map((takeaway, idx) => (
                <li key={idx} className="takeaway-item">
                  <span className="takeaway-bullet">✦</span>
                  <div className="takeaway-text">
                    <FormattedText text={takeaway} />
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {book.relatesToToday && (
            <section className="summary-card glass-panel">
              <h3 className="card-section-title">
                <BookOpen className="card-section-icon" style={{ color: 'var(--accent)' }} /> How This Relates to Today
              </h3>
              <FormattedText text={book.relatesToToday} paragraphClassName="context-text-paragraph" />
            </section>
          )}

          {book.suggestedReads && book.suggestedReads.length > 0 && (
            <section className="summary-card glass-panel">
              <h3 className="card-section-title">
                <BookMarked className="card-section-icon text-gold" /> Suggested Reads
              </h3>
              <div className="chapters-list" style={{ gap: '12px' }}>
                {book.suggestedReads.map((item, idx) => {
                  const thumbUrl = getAuthorImageUrl(item.author);
                  const thumbGradient = getAuthorCoverGradient(item.author);
                  const targetBadge = item.topicSlug
                    ? 'Topic Collection'
                    : item.annotationId
                      ? 'Annotated Passage'
                      : item.chapterId
                        ? 'Chapter'
                        : 'Book';

                  return (
                    <button
                      key={`${item.bookId}-${item.chapterId || item.topicSlug || ''}-${idx}`}
                      type="button"
                      className="chapter-list-item glass-panel card-hover-effect"
                      style={{
                        textAlign: 'left',
                        alignItems: 'center',
                        padding: '12px 16px',
                        gap: '14px',
                      }}
                      onClick={() => onSelectSuggestedRead?.(item)}
                    >
                      <div
                        className="book-cover"
                        style={{
                          width: '52px',
                          height: '74px',
                          padding: '6px',
                          background: thumbGradient,
                          flexShrink: 0,
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}
                      >
                        {thumbUrl ? (
                          <img
                            src={thumbUrl}
                            alt={item.author}
                            className="book-cover-author-overlay"
                          />
                        ) : (
                          <BookOpen size={18} style={{ color: 'rgba(255,255,255,0.8)', position: 'relative', zIndex: 1 }} />
                        )}
                        <span className="book-cover-star" style={{ fontSize: '0.7rem', marginBottom: 0 }}>★</span>
                      </div>

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div
                          className="chapter-item-title"
                          style={{
                            fontWeight: 600,
                            marginBottom: '4px',
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            gap: '6px',
                          }}
                        >
                          <span>{item.title}</span>
                          <span style={{ opacity: 0.75, fontWeight: 400, fontSize: '0.9em' }}>
                            by {item.author}
                          </span>
                          <span
                            style={{
                              fontSize: '0.7rem',
                              fontWeight: 600,
                              padding: '2px 7px',
                              borderRadius: '999px',
                              background: 'rgba(212, 175, 55, 0.14)',
                              color: 'var(--accent-gold, #d4af37)',
                              border: '1px solid rgba(212, 175, 55, 0.28)',
                            }}
                          >
                            {targetBadge}
                          </span>
                        </div>
                        <p
                          style={{
                            margin: 0,
                            fontSize: '0.88rem',
                            color: 'var(--text-secondary)',
                            lineHeight: 1.5,
                          }}
                        >
                          {item.reason}
                        </p>
                      </div>
                      <ChevronRight className="chapter-item-arrow" style={{ flexShrink: 0 }} />
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </div>

        <div className="summary-sidebar-column">
          <section className="chapters-card glass-panel">
            <h3 className="card-section-title">
              <BookOpen className="card-section-icon" /> Chapters
            </h3>
            <div className="chapters-list">
              {book.chapters.map((chapter) => (
                <div key={chapter.id} className="chapter-row-container">
                  <button 
                    className="chapter-list-item glass-panel card-hover-effect"
                    onClick={() => onStartReading(chapter.id)}
                    id={`chapter-full-btn-${chapter.id}`}
                  >
                    <span className="chapter-item-title">{chapter.title}</span>
                    <ChevronRight className="chapter-item-arrow" />
                  </button>

                  {onStartSimplifiedReading && (
                    <button
                      className="chapter-simplified-side-btn glass-panel card-hover-effect"
                      onClick={() => onStartSimplifiedReading(chapter.id)}
                      title="Read chapter simplified version"
                      id={`chapter-simplified-btn-${chapter.id}`}
                    >
                      <Sparkles className="btn-mini-icon text-gold" />
                      <span>Simplified</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

