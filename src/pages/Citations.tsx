import React, { useMemo, useState } from 'react';
import {
  FileText,
  Search as SearchIcon,
  ExternalLink,
  X,
  ArrowLeft,
  HelpCircle,
  Landmark,
} from 'lucide-react';
import {
  MODULAR_CITATIONS,
  type ModularCitationCategory,
} from '../data/citations/citationsData';
import { FAQ_ITEMS } from '../data/faq/faqData';
import { allCountries } from '../data/history';
import { DocumentHead } from '../components/DocumentHead';

interface CitationsProps {
  onSelectFaq: (faqId: string) => void;
  onSelectCountry: (countryId: string) => void;
  onBack?: () => void;
}

const CITATION_CATEGORIES: Array<ModularCitationCategory | 'All'> = [
  'All',
  'Marxist Classic',
  'Official / UN / Legal',
  'Economic and Data',
  'Historical Archive',
  'Investigative Journalism',
];

const PAGE_SIZE = 48;

export const Citations: React.FC<CitationsProps> = ({
  onSelectFaq,
  onSelectCountry,
  onBack,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ModularCitationCategory | 'All'>('All');
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);

  // Build reverse index: citationId -> list of FAQs and History countries referencing it
  const usageMap = useMemo(() => {
    const map = new Map<
      string,
      {
        faqs: Array<{ id: string; question: string }>;
        countries: Array<{ id: string; name: string; flagEmoji: string }>;
      }
    >();

    const ensure = (id: string) => {
      let entry = map.get(id);
      if (!entry) {
        entry = { faqs: [], countries: [] };
        map.set(id, entry);
      }
      return entry;
    };

    for (const faq of FAQ_ITEMS) {
      for (const src of faq.sources || []) {
        if (src.citationId) {
          const entry = ensure(src.citationId);
          if (!entry.faqs.some((f) => f.id === faq.id)) {
            entry.faqs.push({ id: faq.id, question: faq.question });
          }
        }
      }
    }

    for (const country of allCountries) {
      for (const src of country.sources || []) {
        if (src.citationId) {
          const entry = ensure(src.citationId);
          if (!entry.countries.some((c) => c.id === country.id)) {
            entry.countries.push({
              id: country.id,
              name: country.shortName,
              flagEmoji: country.flagEmoji,
            });
          }
        }
      }
    }

    return map;
  }, []);

  const filteredCitations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MODULAR_CITATIONS.filter((cit) => {
      if (selectedCategory !== 'All' && cit.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        cit.title.toLowerCase().includes(q) ||
        (cit.authorOrPublisher?.toLowerCase().includes(q) ?? false) ||
        (cit.summary?.toLowerCase().includes(q) ?? false) ||
        (cit.url?.toLowerCase().includes(q) ?? false) ||
        cit.id.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedCategory]);

  const displayedCitations = filteredCitations.slice(0, visibleLimit);

  return (
    <div className="citations-page-container">
      <DocumentHead
        title="Master Citations Archive : Marx Simplified"
        description="Browse all modular primary sources, archival records, economic data, and historical citations used across Marx Simplified."
      />

      <div className="citations-page-header glass-panel">
        <div className="citations-header-top">
          {onBack && (
            <button type="button" className="btn-back-library" onClick={onBack}>
              <ArrowLeft className="btn-small-icon" />
              <span>Back to Library</span>
            </button>
          )}
          <span className="citations-total-badge">
            <FileText className="btn-tiny-icon text-gold" />
            <span>{MODULAR_CITATIONS.length} Modular Citations</span>
          </span>
        </div>

        <h1 className="citations-page-title">Master Citations and Source Archive</h1>
        <p className="citations-page-subtitle">
          Centralized repository of all primary Marxist texts, UN resolutions, declassified archives, economic datasets, and historical sources referenced across FAQ entries and Country Histories.
        </p>

        <div className="citations-controls-row">
          <div className="library-search-box" style={{ flex: 1, minWidth: '240px' }}>
            <SearchIcon className="library-search-icon" />
            <input
              type="text"
              className="library-search-input"
              placeholder="Search citations by title, author, publisher, or URL..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleLimit(PAGE_SIZE);
              }}
            />
            {searchQuery && (
              <button
                type="button"
                className="glossary-search-clear-btn"
                onClick={() => setSearchQuery('')}
                title="Clear search"
              >
                <X className="btn-small-icon" />
              </button>
            )}
          </div>
        </div>

        <div className="citations-category-pills">
          {CITATION_CATEGORIES.map((cat) => {
            const count =
              cat === 'All'
                ? MODULAR_CITATIONS.length
                : MODULAR_CITATIONS.filter((c) => c.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                className={`imperial-filter-pill ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => {
                  setSelectedCategory(cat);
                  setVisibleLimit(PAGE_SIZE);
                }}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <div className="citations-results-meta">
        Showing <strong>{displayedCitations.length}</strong> of{' '}
        <strong>{filteredCitations.length}</strong> matching citations
      </div>

      <div className="citations-grid">
        {displayedCitations.map((cit) => {
          const usages = usageMap.get(cit.id);
          return (
            <article key={cit.id} className="citation-archive-card glass-panel">
              <div className="citation-archive-top">
                <span className="citation-category-pill">{cit.category}</span>
                {cit.year && <span className="citation-year-pill">{cit.year}</span>}
              </div>

              <h3 className="citation-archive-title">
                {cit.url ? (
                  <a
                    href={cit.url}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="citation-title-link"
                  >
                    <span>{cit.title}</span>
                    <ExternalLink className="icon-tiny text-gold" />
                  </a>
                ) : (
                  <span>{cit.title}</span>
                )}
              </h3>
              {cit.authorOrPublisher && (
                <p className="citation-archive-author">{cit.authorOrPublisher}</p>
              )}
              {cit.summary && <p className="citation-archive-summary">{cit.summary}</p>}

              {usages && (usages.countries.length > 0 || usages.faqs.length > 0) && (
                <div className="citation-used-in">
                  <span className="citation-used-in-label">Referenced in:</span>
                  <div className="citation-used-in-pills">
                    {usages.countries.slice(0, 4).map((c) => (
                      <button
                        key={`c-${c.id}`}
                        type="button"
                        className="citation-ref-pill"
                        onClick={() => onSelectCountry(c.id)}
                        title={`View ${c.name} History`}
                      >
                        <Landmark className="btn-tiny-icon" />
                        <span>
                          {c.flagEmoji} {c.name}
                        </span>
                      </button>
                    ))}
                    {usages.faqs.slice(0, 3).map((f) => (
                      <button
                        key={`f-${f.id}`}
                        type="button"
                        className="citation-ref-pill"
                        onClick={() => onSelectFaq(f.id)}
                        title={f.question}
                      >
                        <HelpCircle className="btn-tiny-icon" />
                        <span>
                          FAQ: {f.question.length > 42 ? `${f.question.slice(0, 42)}...` : f.question}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {cit.url && (
                <div className="citation-archive-footer">
                  <a
                    href={cit.url}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="source-url-link"
                  >
                    <span>Open Source Document</span>
                    <ExternalLink className="btn-small-icon" />
                  </a>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {displayedCitations.length < filteredCitations.length && (
        <div className="citations-load-more-wrap">
          <button
            type="button"
            className="imperial-view-all-btn"
            style={{ maxWidth: '340px' }}
            onClick={() => setVisibleLimit((prev) => prev + PAGE_SIZE)}
          >
            Load More Citations ({filteredCitations.length - displayedCitations.length} remaining)
          </button>
        </div>
      )}
    </div>
  );
};
