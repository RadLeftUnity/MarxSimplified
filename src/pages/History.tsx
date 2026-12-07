import React, { useState, useEffect } from 'react';
import {
  allCountries,
  getCountryById,
  getImperialismForCountry,
  getAlliedForCountry,
  isSettlerState,
  CATEGORY_LABELS,
  CONTINENT_LIST,
  getCountryContinent,
  type CountryCategory,
  type Continent,
  type ImperialismStatus,
} from '../data/history';
import { TimelineView } from '../components/TimelineView';
import { WorldHistoryMap, type ArrowSelectPayload } from '../components/WorldHistoryMap';
import { ImperialismDossier } from '../components/ImperialismDossier';
import { FormattedText } from '../components/FormattedText';
import { resolveHistoryCitation } from '../data/citations/citationsData';
import {
  Search as SearchIcon,
  X,
  ArrowLeft,
  BookOpen,
  Globe,
  Landmark,
  FileText,
  ExternalLink,
  ChevronRight,
  Shield,
  Compass,
  RefreshCw,
  ArrowRight,
  Clock,
  Zap,
  Info,
  LayoutGrid,
  Map as MapIcon,
  Crosshair,
} from 'lucide-react';
import { CopyImageButton } from '../components/CopyImageButton';
import { generateHistoryCardCanvas } from '../utils/shareCardCanvas';

interface HistoryProps {
  onBackToLibrary?: () => void;
}

function getTruncatedMarkdown(text: string, maxLength: number = 165): string {
  if (!text) return '';
  const firstParagraph = text.split(/\n\s*\n/)[0].trim();
  if (firstParagraph.length <= maxLength) return firstParagraph;
  
  let truncated = firstParagraph.slice(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');
  if (lastSpace > 0) {
    truncated = truncated.slice(0, lastSpace);
  }
  return `${truncated}...`;
}

function getFallbackContradictions(country: { category: CountryCategory; isHistoricState?: boolean; contradictions?: string[] }): string[] {
  if (country.contradictions && country.contradictions.length > 0) {
    return country.contradictions;
  }

  // Historic Socialist States
  if (country.isHistoricState && (country.category === 'aes' || (country as any).categories?.includes('former-aes'))) {
    return [
      'Administrative technocracy alienated factory workers, leading to decreased labor productivity and social alienation, while imperialist propaganda apparatuses like Radio Free Europe and CIA covert media explicitly exploited this friction to frame capitalist restoration as democratic liberation.',
      'Unilateral Western military encirclement forced massive capital diversion into heavy defense, leading to light consumer commodity shortages, which US imperialist strategists explicitly weaponized to pressure public planned infrastructure.',
      'Introducing market self-financing created corrupt party-state enterprise managers, leading to black-market capital accumulation, which Western intelligence and financial institutions exploited to orchestrate 1990s privatization.',
      'Uneven regional economic development led to nationalist splits and fractured diplomatic solidarity, which imperialist intelligence agencies exploited to isolate individual nations and enforce IMF structural adjustment.'
    ];
  }

  // Active AES / Socialist States
  if (country.category === 'aes') {
    return [
      'Integrating market mechanisms builds productive forces, but leads to emerging private wealth and class stratification, while imperialist entities leverage international trade channels to cultivate domestic lobbies demanding deregulation.',
      'Unilateral US blockades restrict foreign currency reserves, leading to supply bottlenecks in medicine and tech, while imperialist media weaponize these artificially engineered shortages to manufacture anti-government unrest.',
      'Private capital accumulation risks breeding technocratic managers seeking integration with global finance, which imperialist NGOs and think tanks actively target with color revolution strategies.',
      'Maintaining socialist development requires firm party anti-corruption campaigns, leading to tension with international corporate investors, which imperialist states exploit to accuse sovereign nations of authoritarian interference.'
    ];
  }

  // Global South / Anti-Imperialist States
  if (country.category === 'global-south') {
    return [
      'Structural dependency on exporting raw commodities leaves national budgets vulnerable to foreign price shocks, leading to severe inflation, while the IMF and World Bank exploit these economic crises to demand privatization of sovereign oil, mineral, and utility assets.',
      'Elite ownership of press networks disseminates anti-worker propaganda, leading to fragmented working-class solidarity, while US NED and CIA soft-power initiatives exploit these media channels to finance comprador opposition parties.',
      'Domestic capitalists allied with foreign monopolies hoard food supplies and orchestrate capital flight, leading to artificial economic paralysis, while imperialist intelligence services coordinate directly with these oligarchs to organize military coups.',
      'Sovereign anti-imperialist leadership protects national territory from NATO military bases, yet internal capitalist property relations persist, which imperialist forces exploit to infiltrate trade unions and divide popular movements.'
    ];
  }

  // Global North / Imperial Core States
  return [
    'Real wage stagnation and corporate monopoly price-gouging lead to systemic housing crises, medical debt, and declining living standards, which oligarchic ruling classes exploit to enforce labor discipline and suppress unionization.',
    'Capitalist monopolies extract super-profits from Global South resource exploitation, leading to funded social concessions that historically pacified domestic labor aristocracies, which ruling elites roll back as Western imperial hegemony declines.',
    'Systemic racialized and anti-immigrant propaganda is aggressively promoted by ruling elites, leading to fragmented working-class solidarity, which imperialist state apparatuses exploit to divert public anger away from capitalist monopolies.',
    'Expanding war budgets and speculative finance starve public health and municipal infrastructure, leading to decaying social services, which imperialist defense contractors and Wall Street monopolies exploit to extract public revenue.'
  ];
}

export const History: React.FC<HistoryProps> = ({ onBackToLibrary }) => {
  const [selectedCountryId, setSelectedCountryId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<CountryCategory | 'all' | 'settler'>('all');
  const [selectedContinent, setSelectedContinent] = useState<Continent | 'all'>('all');
  const [selectedIdeology, setSelectedIdeology] = useState<string>('all');
  const [stateStatusFilter, setStateStatusFilter] = useState<'all' | 'active' | 'historic'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'name-asc' | 'name-desc' | 'ideology' | 'era'>('name-asc');
  const [catalogView, setCatalogView] = useState<'grid' | 'map'>('map');
  const [mainTab, setMainTab] = useState<'timeline' | 'overview' | 'imperial-relations' | 'contradictions' | 'sources'>('timeline');
  const [imperialDirection, setImperialDirection] = useState<'imperialising' | 'imperialised-by' | 'allied'>('imperialising');
  const [imperialFilter, setImperialFilter] = useState<'all' | ImperialismStatus>('all');
  const [selectedRelationId, setSelectedRelationId] = useState<string | null>(null);

  // Handle URL navigation (e.g. /history/albania-modern, ?country=albania-modern, or #country-albania-modern)
  useEffect(() => {
    const handleUrlChange = () => {
      const pathname = window.location.pathname;
      const search = window.location.search;
      const hash = window.location.hash.replace('#', '');
      const params = new URLSearchParams(search);

      let countryId = '';
      if (pathname.startsWith('/history/') && pathname !== '/history') {
        countryId = pathname.split('/history/')[1].split('/')[0];
      } else if (search.includes('country=')) {
        countryId = params.get('country') || '';
      } else if (hash.startsWith('country-')) {
        countryId = hash.replace('country-', '');
      }

      if (countryId) {
        setSelectedCountryId(countryId);
        const tabParam = params.get('tab');
        const relationParam = params.get('relation');
        if (tabParam === 'imperialism' || relationParam) {
          setMainTab('imperial-relations');
          setImperialFilter('all');
          if (relationParam) {
            const { imperialising, imperialisedBy } = getImperialismForCountry(countryId);
            const alliedList = getAlliedForCountry(countryId);
            if (imperialising.some((r) => r.id === relationParam)) {
              setImperialDirection('imperialising');
            } else if (imperialisedBy.some((r) => r.id === relationParam)) {
              setImperialDirection('imperialised-by');
            } else if (alliedList.some((a) => a.relation.id === relationParam)) {
              setImperialDirection('allied');
            }
            setSelectedRelationId(relationParam);
          }
        }
      }
    };

    handleUrlChange();
    window.addEventListener('hashchange', handleUrlChange);
    window.addEventListener('popstate', handleUrlChange);
    return () => {
      window.removeEventListener('hashchange', handleUrlChange);
      window.removeEventListener('popstate', handleUrlChange);
    };
  }, []);

  const handleSelectCountry = (id: string) => {
    setSelectedCountryId(id);
    setMainTab('timeline');
    setImperialDirection('imperialising');
    setImperialFilter('all');
    setSelectedRelationId(null);
    window.history.pushState(null, '', `/history/${id}`);
  };

  const handleSelectArrowRelation = ({
    countryId,
    direction,
    relationId,
  }: ArrowSelectPayload) => {
    setSelectedCountryId(countryId);
    setMainTab('imperial-relations');
    setImperialDirection(direction);
    setImperialFilter('all');
    setSelectedRelationId(relationId);
    window.history.pushState(
      null,
      '',
      `/history/${countryId}?tab=imperialism&relation=${encodeURIComponent(relationId)}`
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearCountry = () => {
    setSelectedCountryId(null);
    window.history.pushState(null, '', '/history');
  };

  const handleResetAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedContinent('all');
    setSelectedIdeology('all');
    setStateStatusFilter('all');
    setSortBy('name-asc');
  };

  // Collect available unique ideologies for filter dropdown
  const availableIdeologies = Array.from(
    new Set(allCountries.map((c) => c.governingIdeology).filter(Boolean) as string[])
  ).sort();

  // Filter and sort country archive
  const filteredCountries = allCountries
    .filter((country) => {
      // Category Filter
      if (selectedCategory === 'settler') {
        if (!isSettlerState(country)) return false;
      } else if (selectedCategory !== 'all') {
        const categories = country.categories || [country.category];
        if (!categories.includes(selectedCategory)) return false;
      }

      // Continent Filter
      if (selectedContinent !== 'all' && getCountryContinent(country) !== selectedContinent) {
        return false;
      }

      // State Status Filter
      if (stateStatusFilter === 'active' && country.isHistoricState) return false;
      if (stateStatusFilter === 'historic' && !country.isHistoricState) return false;

      // Ideology Filter
      if (selectedIdeology !== 'all' && country.governingIdeology !== selectedIdeology) return false;

      // Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = country.name.toLowerCase().includes(q);
        const matchShort = country.shortName.toLowerCase().includes(q);
        const matchLeaders = country.keyLeaders.some((l) => l.toLowerCase().includes(q));
        const matchIdeology = country.governingIdeology?.toLowerCase().includes(q) ?? false;
        const matchOverview = country.overviewText.toLowerCase().includes(q);
        const matchParty = country.governingParty?.toLowerCase().includes(q) ?? false;
        return matchName || matchShort || matchLeaders || matchIdeology || matchOverview || matchParty;
      }

      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
      if (sortBy === 'name-desc') return b.name.localeCompare(a.name);
      if (sortBy === 'ideology') return (a.governingIdeology || '').localeCompare(b.governingIdeology || '');
      if (sortBy === 'era') return (a.era || '').localeCompare(b.era || '');
      return 0;
    });

  const activeCountry = selectedCountryId ? getCountryById(selectedCountryId) : null;

  const handleJumpToCitation = (citationNum: string) => {
    setMainTab('sources');
    setTimeout(() => {
      const el = document.getElementById(`history-citation-${citationNum}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('citation-card-highlighted');
        setTimeout(() => el.classList.remove('citation-card-highlighted'), 2200);
      }
    }, 60);
  };

  const renderHistoryCitation = (citationNum: string) => {
    const rawMatch = activeCountry?.sources.find((s) => String(s.id) === citationNum);
    const matchedSource = rawMatch ? resolveHistoryCitation(rawMatch) : undefined;
    return (
      <a
        href={`#history-citation-${citationNum}`}
        className="faq-citation-badge-link"
        onClick={(e) => {
          e.preventDefault();
          handleJumpToCitation(citationNum);
        }}
        title={
          matchedSource
            ? `Jump to Source [${citationNum}]: ${matchedSource.label}`
            : `Jump to Source [${citationNum}]`
        }
      >
        [{citationNum}]
      </a>
    );
  };

  return (
    <div className={`history-page-wrapper ${activeCountry ? 'detail-mode' : 'catalog-mode'}`}>
      {/* Top Header Bar */}
      <header className="history-header">
        <div className="history-header-left">
          <button className="btn-back-library" onClick={activeCountry ? handleClearCountry : onBackToLibrary}>
            <ArrowLeft className="btn-icon" />
            <span>{activeCountry ? 'Back to State & Country Archive' : 'Back to Library'}</span>
          </button>
        </div>
        {activeCountry && (
          <div className="history-header-title">
            {activeCountry.flagUrl ? (
              <img
                src={activeCountry.flagUrl}
                alt={`${activeCountry.name} Flag`}
                className="country-flag-inline-img"
                style={{ width: '28px', height: '19px', marginRight: '10px' }}
                onError={(e) => { (e.currentTarget as HTMLElement).style.display = 'none'; }}
              />
            ) : (
              <span className="country-flag-inline" style={{ marginRight: '10px', fontSize: '1.4rem' }}>{activeCountry.flagEmoji}</span>
            )}
            <h1>{activeCountry.name}</h1>
          </div>
        )}
      </header>

      {/* Main Container */}
      {activeCountry ? (
        /* Detailed Country View Layout */
        <div className="country-detail-container">
          {/* Left Column: Fixed Compact Metadata Sidebar */}
          <aside className="country-sidebar-pane">
            {activeCountry.coverImage && (
              <div className="sidebar-background-hero">
                <img
                  src={activeCountry.coverImage}
                  alt=""
                  className="sidebar-hero-bg-img"
                  onError={(e) => { (e.currentTarget.parentElement as HTMLElement).style.display = 'none'; }}
                />
                <div className="sidebar-hero-gradient-overlay" />
              </div>
            )}

            <div className="country-header-badge-row">
              <span className={`country-category-pill category-${activeCountry.category}`}>
                {CATEGORY_LABELS[activeCountry.category]?.label || activeCountry.category}
              </span>
              <CopyImageButton
                className="compact-gov-link-pill"
                id={`history-copy-img-${activeCountry.id}`}
                onGenerateCanvas={() =>
                  generateHistoryCardCanvas({
                    name: activeCountry.name,
                    shortName: activeCountry.shortName,
                    flagUrl: activeCountry.flagUrl,
                    coverImage: activeCountry.coverImage,
                    era: activeCountry.era,
                    governingIdeology: activeCountry.governingIdeology,
                    overviewText: activeCountry.overviewText,
                  })
                }
              />
              {activeCountry.officialGovUrl && (
                <a
                  href={activeCountry.officialGovUrl}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="compact-gov-link-pill"
                  title={`Official Government Portal for ${activeCountry.name}`}
                >
                  <Globe className="btn-tiny-icon text-gold" />
                  <span>Gov Site</span>
                  <ExternalLink className="btn-tiny-icon" />
                </a>
              )}
            </div>

            <div className="country-title-row">
              <span className="country-flag-inline">
                {activeCountry.flagUrl ? (
                  <img
                    src={activeCountry.flagUrl}
                    alt={`${activeCountry.name} Flag`}
                    className="country-flag-inline-img"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.style.display = 'none';
                      if (target.parentElement) {
                        target.parentElement.innerText = activeCountry.flagEmoji;
                      }
                    }}
                  />
                ) : (
                  activeCountry.flagEmoji
                )}
              </span>
              <h2 className="country-title">{activeCountry.name}</h2>
            </div>
            <p className="country-era-subtitle">{activeCountry.era}</p>

            <div className="sidebar-info-banners-container">
              <div className="sidebar-info-banner party-banner">
                <div className="banner-header">
                  <Shield className="banner-icon" />
                  <span>{activeCountry.isHistoricState ? 'Historic Governing Party' : 'Current Governing Party'}</span>
                </div>
                <div className="banner-content">
                  <FormattedText text={activeCountry.governingParty || 'State Administration'} />
                </div>
              </div>

              <div className="sidebar-info-banner ideology-banner">
                <div className="banner-header">
                  <Compass className="banner-icon" />
                  <span>{activeCountry.isHistoricState ? 'Historic Economic System' : 'Economic System'}</span>
                </div>
                <div className="banner-content">
                  <FormattedText text={activeCountry.governingIdeology || 'Capitalism'} />
                </div>
              </div>
            </div>

            {activeCountry.counterpartInfo && (
              <div className="counterpart-comparison-box">
                <div className="counterpart-header">
                  <div className="counterpart-header-left">
                    <RefreshCw className="btn-tiny-icon text-gold" />
                    <span className="counterpart-label">{activeCountry.counterpartInfo.label}</span>
                  </div>
                  <span className="counterpart-hover-badge" title="Hover to view comparison analysis">
                    <Info className="btn-tiny-icon" />
                    <span>Info</span>
                  </span>
                </div>

                <div className="counterpart-body">
                  <button
                    className="counterpart-link-btn"
                    onClick={() => handleSelectCountry(activeCountry.counterpartInfo!.id)}
                  >
                    <span>{activeCountry.counterpartInfo.name}</span>
                    <ArrowRight className="btn-tiny-icon" />
                  </button>
                </div>

                {/* Floating Rollover Hover Card */}
                <div className="counterpart-rollover-card glass-panel">
                  <div className="rollover-header">
                    <RefreshCw className="btn-tiny-icon text-gold" />
                    <span className="rollover-title">{activeCountry.counterpartInfo.label}</span>
                  </div>
                  <div className="rollover-subhead">
                    <span>{activeCountry.name}</span>
                    <span className="vs-tag">vs</span>
                    <span>{activeCountry.counterpartInfo.name}</span>
                  </div>
                  <p className="rollover-contrast-text">
                    {activeCountry.counterpartInfo.contrastText}
                  </p>
                </div>
              </div>
            )}
          </aside>

          {/* Right Column: Main Detail Content Pane */}
          <main className="country-main-content-pane">
            {/* Top Main Tab Bar */}
            <div className="main-pane-tabs-bar">
              <button
                className={`main-pane-tab-btn ${mainTab === 'timeline' ? 'active' : ''}`}
                onClick={() => setMainTab('timeline')}
              >
                <Clock className="btn-small-icon" />
                <span>Timeline and History</span>
                <span className="tab-count-badge">{activeCountry.timeline.length}</span>
              </button>

              <button
                className={`main-pane-tab-btn ${mainTab === 'overview' ? 'active' : ''}`}
                onClick={() => setMainTab('overview')}
              >
                <BookOpen className="btn-small-icon" />
                <span>Overview</span>
              </button>

              <button
                className={`main-pane-tab-btn ${mainTab === 'imperial-relations' ? 'active' : ''}`}
                onClick={() => setMainTab('imperial-relations')}
              >
                <Crosshair className="btn-small-icon" />
                <span>Imperialism</span>
                <span className="tab-count-badge">
                  {(() => {
                    const rels = getImperialismForCountry(activeCountry.id);
                    return rels.imperialising.length + rels.imperialisedBy.length;
                  })()}
                </span>
              </button>

              <button
                className={`main-pane-tab-btn ${mainTab === 'contradictions' ? 'active' : ''}`}
                onClick={() => setMainTab('contradictions')}
              >
                <Zap className="btn-small-icon" />
                <span>Analysis</span>
                <span className="tab-count-badge">
                  {(activeCountry.contradictions || getFallbackContradictions(activeCountry)).length}
                </span>
              </button>

              <button
                className={`main-pane-tab-btn ${mainTab === 'sources' ? 'active' : ''}`}
                onClick={() => setMainTab('sources')}
              >
                <FileText className="btn-small-icon" />
                <span>Sources</span>
                <span className="tab-count-badge">{activeCountry.sources.length}</span>
              </button>
            </div>

            {/* Main Pane Viewport Content */}
            <div className={`main-pane-content-viewport ${mainTab === 'timeline' ? 'has-timeline' : ''}`}>
              {mainTab === 'timeline' && (
                <TimelineView
                  timeline={activeCountry.timeline}
                  sources={activeCountry.sources.map(resolveHistoryCitation)}
                  countryName={activeCountry.name}
                  flagUrl={activeCountry.flagUrl}
                  coverImage={activeCountry.coverImage}
                  onJumpToCitation={handleJumpToCitation}
                />
              )}

              {mainTab === 'overview' && (
                <div className="tab-pane-fade main-pane-overview-container">
                  {activeCountry.coverImage && (
                    <div className="country-cover-image-wrapper">
                      <img
                        src={activeCountry.coverImage}
                        alt={`${activeCountry.shortName} Historical Art`}
                        className="country-cover-image"
                      />
                    </div>
                  )}
                  <div className="country-overview-box glass-panel">
                    <span className="box-section-label">
                      <BookOpen className="section-icon text-gold" /> Educational Historical Analysis and Overview
                    </span>
                    <FormattedText
                      text={activeCountry.overviewText}
                      paragraphClassName="country-overview-paragraph"
                      renderCitation={renderHistoryCitation}
                    />
                  </div>
                </div>
              )}

              {mainTab === 'imperial-relations' && (() => {
                const { imperialising, imperialisedBy } = getImperialismForCountry(activeCountry.id);
                const alliedList = getAlliedForCountry(activeCountry.id);
                const filterFn = (status: ImperialismStatus) =>
                  imperialFilter === 'all' || imperialFilter === status;

                const effectiveDirection: 'imperialising' | 'imperialised-by' | 'allied' =
                  imperialDirection === 'allied'
                    ? 'allied'
                    : imperialDirection === 'imperialising' && imperialising.length === 0 && imperialisedBy.length > 0
                      ? 'imperialised-by'
                      : imperialDirection === 'imperialised-by' && imperialisedBy.length === 0 && imperialising.length > 0
                        ? 'imperialising'
                        : imperialDirection;

                const dirItems =
                  effectiveDirection === 'imperialising'
                    ? imperialising.map((rel) => ({
                        rel,
                        partnerId: rel.imperialisedId,
                      }))
                    : effectiveDirection === 'imperialised-by'
                      ? imperialisedBy.map((rel) => ({
                          rel,
                          partnerId: rel.imperialiserId,
                        }))
                      : alliedList.map((a) => ({
                          rel: a.relation,
                          partnerId: a.partnerId,
                        }));

                const filteredDirItems = dirItems.filter((item) => filterFn(item.rel.status));
                const activeEntry =
                  filteredDirItems.find((item) => item.rel.id === selectedRelationId) ||
                  filteredDirItems[0] ||
                  null;

                return (
                  <div className="tab-pane-fade imperial-relations-layout">
                    {/* Left Vertical Menu Box: Direction Tabs + Status Filter + Country Selectors */}
                    <aside className="imperial-left-menu glass-panel">
                      <div className="imperial-direction-tabs" role="tablist" aria-label="Imperialism direction">
                        <button
                          type="button"
                          className={`imperial-dir-tab ${effectiveDirection === 'imperialising' ? 'active' : ''}`}
                          onClick={() => {
                            setImperialDirection('imperialising');
                            setSelectedRelationId(null);
                          }}
                        >
                          <span>Imperialising</span>
                          <span className="dir-tab-count">{imperialising.length}</span>
                        </button>
                        <button
                          type="button"
                          className={`imperial-dir-tab ${effectiveDirection === 'imperialised-by' ? 'active' : ''}`}
                          onClick={() => {
                            setImperialDirection('imperialised-by');
                            setSelectedRelationId(null);
                          }}
                        >
                          <span>Imperialised By</span>
                          <span className="dir-tab-count">{imperialisedBy.length}</span>
                        </button>
                        <button
                          type="button"
                          className={`imperial-dir-tab ${effectiveDirection === 'allied' ? 'active' : ''}`}
                          onClick={() => {
                            setImperialDirection('allied');
                            setSelectedRelationId(null);
                          }}
                        >
                          <span>Allied</span>
                          <span className="dir-tab-count">{alliedList.length}</span>
                        </button>
                      </div>

                      <div className="imperial-filter-pills vertical-box-filters" role="group" aria-label="Filter current or former relations">
                        {(
                          [
                            { id: 'all', label: `All (${dirItems.length})` },
                            { id: 'current', label: 'Current' },
                            { id: 'former', label: 'Former' },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            className={`imperial-filter-pill ${imperialFilter === opt.id ? 'active' : ''}`}
                            onClick={() => setImperialFilter(opt.id)}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>

                      {filteredDirItems.length > 0 && (
                        <div className="imperial-vertical-list">
                          {filteredDirItems.map(({ rel, partnerId }) => {
                            const partner = getCountryById(partnerId);
                            const isActive = activeEntry?.rel.id === rel.id;
                            return (
                              <button
                                key={rel.id}
                                type="button"
                                className={`imperial-vertical-btn ${isActive ? 'active' : ''} status-${rel.status}`}
                                onClick={() => setSelectedRelationId(rel.id)}
                              >
                                <span className="imperial-vertical-name">
                                  {partner?.flagEmoji || ''} {partner?.shortName || partnerId}
                                </span>
                                <span className={`selector-status-tag status-${rel.status}`}>
                                  {rel.status === 'current' ? 'Current' : 'Former'}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </aside>

                    {/* Right Dossier Pane */}
                    <div className="imperial-dossier-pane">
                      {!activeEntry ? (
                        <div className="glass-panel imperial-empty-state">
                          <p>
                            No {imperialFilter === 'all' ? 'curated' : imperialFilter}{' '}
                            {effectiveDirection === 'imperialising'
                              ? 'imperialising'
                              : effectiveDirection === 'imperialised-by'
                                ? 'imperialised'
                                : 'allied'}{' '}
                            records are listed for {activeCountry.shortName} yet.
                          </p>
                        </div>
                      ) : (
                        <ImperialismDossier
                          key={activeEntry.rel.id}
                          relation={activeEntry.rel}
                          partnerCountry={getCountryById(activeEntry.partnerId)}
                          partnerIdOverride={activeEntry.partnerId}
                          direction={effectiveDirection}
                          onSelectCountry={handleSelectCountry}
                        />
                      )}
                    </div>
                  </div>
                );
              })()}

              {mainTab === 'contradictions' && (
                <div className="tab-pane-fade main-pane-contradictions-container">
                  <div className="country-contradictions-box glass-panel">
                    <span className="box-section-label">
                      <Zap className="section-icon text-gold" /> Analysis
                    </span>
                    <p className="contradictions-intro-note">
                      A materialist analysis detailing internal class tensions, economic vulnerabilities, key historical developments, political figures, and imperialist dynamics.
                    </p>
                    <ul className="contradictions-list">
                      {(activeCountry.contradictions && activeCountry.contradictions.length > 0
                        ? activeCountry.contradictions
                        : getFallbackContradictions(activeCountry)
                      ).map((item, idx) => (
                        <li key={idx} className="contradiction-item-card glass-panel">
                          <span className="contradiction-bullet-num">{idx + 1}</span>
                          <div className="contradiction-text-content">
                            <FormattedText
                              text={item}
                              paragraphClassName="contradiction-paragraph"
                              renderCitation={renderHistoryCitation}
                            />
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {mainTab === 'sources' && (
                <div className="tab-pane-fade main-pane-sources-container">
                  <div className="country-sources-box glass-panel">
                    <span className="box-section-label">
                      <FileText className="section-icon text-gold" /> Master Citations and Source Archive
                    </span>
                    <div className="sources-list">
                      {activeCountry.sources.map((rawSource) => {
                        const source = resolveHistoryCitation(rawSource);
                        return (
                        <div key={source.id} id={`history-citation-${source.id}`} className="source-item">
                          <span className="source-num">[{source.id}]</span>
                          <div className="source-details">
                            {source.url ? (
                              <a
                                href={source.url}
                                target="_blank"
                                rel="noopener noreferrer nofollow"
                                className="citation-title-link"
                              >
                                <span>{source.label}</span>
                                <ExternalLink className="icon-tiny text-gold" />
                              </a>
                            ) : (
                              <span className="source-label-text">{source.label}</span>
                            )}
                            {source.publisher && (
                              <span className="source-sub-text">
                                {source.publisher} {source.year ? `(${source.year})` : ''}
                              </span>
                            )}
                          </div>
                        </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </main>
        </div>
      ) : (
        /* State Catalog Split Grid View */
        <div className="history-catalog-layout-grid">
          {/* Left Column: Filter and Search Controls Sidebar */}
          <aside className="history-catalog-sidebar glass-panel">
            {/* Search Box */}
            <div className="sidebar-section">
              <span className="sidebar-section-label">Search Nations</span>
              <div className="glossary-search-box">
                <SearchIcon className="library-search-icon" />
                <input
                  type="text"
                  className="library-search-input"
                  placeholder="Search countries, leaders..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  id="history-search-input"
                />
                {searchQuery && (
                  <button className="glossary-search-clear-btn" onClick={() => setSearchQuery('')} title="Clear search">
                    <X className="btn-small-icon" />
                  </button>
                )}
              </div>
            </div>

            {/* Compact 2-Column Grid Filters */}
            <div className="sidebar-filter-grid">
              {/* Category / Region */}
              <div className="sidebar-field">
                <label htmlFor="history-category-select" className="sidebar-section-label">Category</label>
                <select
                  id="history-category-select"
                  className="history-filter-select"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as any)}
                >
                  <option value="all">All Categories</option>
                  <option value="aes">AES / Socialist</option>
                  <option value="anti-imperialist">Anti-Imperialist (Non-AES)</option>
                  <option value="global-south">Global South</option>
                  <option value="global-north">Global North</option>
                  <option value="settler">Settler States ({allCountries.filter(isSettlerState).length})</option>
                </select>
              </div>

              {/* Continent */}
              <div className="sidebar-field">
                <label htmlFor="history-continent-select" className="sidebar-section-label">Continent</label>
                <select
                  id="history-continent-select"
                  className="history-filter-select"
                  value={selectedContinent}
                  onChange={(e) => setSelectedContinent(e.target.value as any)}
                >
                  <option value="all">All Continents ({allCountries.length})</option>
                  {CONTINENT_LIST.map((cont) => {
                    const count = allCountries.filter((c) => getCountryContinent(c) === cont).length;
                    return (
                      <option key={cont} value={cont}>
                        {cont} ({count})
                      </option>
                    );
                  })}
                </select>
              </div>

              {/* State Status */}
              <div className="sidebar-field">
                <label htmlFor="history-status-select" className="sidebar-section-label">State Status</label>
                <select
                  id="history-status-select"
                  className="history-filter-select"
                  value={stateStatusFilter}
                  onChange={(e) => setStateStatusFilter(e.target.value as any)}
                >
                  <option value="all">All States ({allCountries.length})</option>
                  <option value="active">Active ({allCountries.filter((c) => !c.isHistoricState).length})</option>
                  <option value="historic">Historic ({allCountries.filter((c) => c.isHistoricState).length})</option>
                </select>
              </div>

              {/* Economic System */}
              <div className="sidebar-field">
                <label htmlFor="history-ideology-select" className="sidebar-section-label">Economic System</label>
                <select
                  id="history-ideology-select"
                  className="history-filter-select"
                  value={selectedIdeology}
                  onChange={(e) => setSelectedIdeology(e.target.value)}
                >
                  <option value="all">All Systems</option>
                  {availableIdeologies.map((ideo) => (
                    <option key={ideo} value={ideo}>
                      {ideo}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Sort Order and Reset Controls */}
            <div className="sidebar-filter-grid">
              <div className="sidebar-field" style={{ gridColumn: (selectedCategory !== 'all' || selectedContinent !== 'all' || selectedIdeology !== 'all' || stateStatusFilter !== 'all' || searchQuery || sortBy !== 'name-asc') ? 'span 1' : 'span 2' }}>
                <label htmlFor="history-sort-select" className="sidebar-section-label">Sort Order</label>
                <select
                  id="history-sort-select"
                  className="history-filter-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                >
                  <option value="name-asc">Name (A – Z)</option>
                  <option value="name-desc">Name (Z – A)</option>
                  <option value="ideology">Economic System</option>
                  <option value="era">Historical Era</option>
                </select>
              </div>

              {(selectedCategory !== 'all' || selectedContinent !== 'all' || selectedIdeology !== 'all' || stateStatusFilter !== 'all' || searchQuery || sortBy !== 'name-asc') && (
                <div className="sidebar-field" style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'flex-end' }}>
                  <button className="btn-back-library btn-reset-compact" onClick={handleResetAllFilters} style={{ width: '100%', height: '36px', justifyContent: 'center' }}>
                    <X className="btn-small-icon" /> Reset
                  </button>
                </div>
              )}
            </div>
          </aside>

          {/* Right Column: Cards Grid Header and Grid */}
          <main className="history-catalog-main-content">
            <div className="history-stats-bar">
              <span className="history-stats-count">
                Showing <strong>{filteredCountries.length}</strong> of {allCountries.length} nations
                {selectedCategory !== 'all' && ` • Category: ${CATEGORY_LABELS[selectedCategory]?.label}`}
                {selectedContinent !== 'all' && ` • Continent: ${selectedContinent}`}
                {selectedIdeology !== 'all' && ` • Ideology: ${selectedIdeology}`}
                {stateStatusFilter !== 'all' && ` • Status: ${stateStatusFilter}`}
                {searchQuery && ` • Search: "${searchQuery}"`}
              </span>

              <div className="history-view-toggle" role="tablist" aria-label="Archive view mode">
                <button
                  type="button"
                  role="tab"
                  aria-selected={catalogView === 'grid'}
                  className={`history-view-btn ${catalogView === 'grid' ? 'active' : ''}`}
                  onClick={() => setCatalogView('grid')}
                >
                  <LayoutGrid className="btn-small-icon" />
                  <span>Grid View</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={catalogView === 'map'}
                  className={`history-view-btn ${catalogView === 'map' ? 'active' : ''}`}
                  onClick={() => setCatalogView('map')}
                >
                  <MapIcon className="btn-small-icon" />
                  <span>World Map</span>
                </button>
              </div>
            </div>

            {catalogView === 'map' ? (
              <WorldHistoryMap
                allCountries={allCountries}
                filteredCountries={filteredCountries}
                onSelectCountry={handleSelectCountry}
                onSelectArrowRelation={handleSelectArrowRelation}
              />
            ) : (
            /* Country Cards Grid */
            <div className="country-cards-grid">
              {filteredCountries.length === 0 ? (
                <div className="glossary-empty-state glass-panel" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px 20px' }}>
                  <h3>No matching country histories found</h3>
                  <p style={{ margin: '8px 0 16px', color: 'var(--text-secondary)' }}>
                    No countries match your current search "{searchQuery}" or active category filter.
                  </p>
                  <button
                    className="nav-footer-btn"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                      setStateStatusFilter('all');
                    }}
                    style={{ margin: '0 auto' }}
                  >
                    Reset Search and Filters
                  </button>
                </div>
              ) : (
                filteredCountries.map((country) => (
                  <div
                    key={country.id}
                    className="country-card glass-panel card-hover-effect"
                    onClick={() => handleSelectCountry(country.id)}
                    id={`country-card-${country.id}`}
                  >
                    {country.coverImage && (
                      <div className="card-image-container">
                        {country.isHistoricState && (
                          <span className="card-historic-badge">
                            <Landmark style={{ width: 11, height: 11 }} /> Historic State
                          </span>
                        )}
                        <img src={country.coverImage} alt={country.name} className="card-cover-img" />
                        <div className="card-image-overlay" />

                        <div className={`country-card-fixed-banner category-banner-${country.category}`}>
                          <div className="banner-categories-list">
                            {(country.categories || [country.category]).map((cat) => (
                              <span key={cat} className="banner-category-tag">
                                {CATEGORY_LABELS[cat]?.label || 'State History'}
                              </span>
                            ))}
                          </div>
                          <span className="banner-era-tag">{country.era}</span>
                        </div>
                      </div>
                    )}

                    <div className="card-content-body">
                      <div className="card-title-row">
                        <span className="card-flag-inline">
                          {country.flagUrl ? (
                            <img
                              src={country.flagUrl}
                              alt={`${country.name} Flag`}
                              className="card-flag-inline-img"
                              onError={(e) => {
                                const target = e.currentTarget;
                                target.style.display = 'none';
                                if (target.parentElement) {
                                  target.parentElement.innerText = country.flagEmoji;
                                }
                              }}
                            />
                          ) : (
                            country.flagEmoji
                          )}
                        </span>
                        <h3 className="card-country-name">{country.name}</h3>
                      </div>

                      <div className="card-blurb-text">
                        <FormattedText text={getTruncatedMarkdown(country.overviewText, 140)} highlightJargon={false} />
                      </div>

                      <div className="card-footer-action">
                        <span className="action-text">Explore Timeline and History</span>
                        <ChevronRight className="btn-small-icon" />
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            )}
          </main>
        </div>
      )}
    </div>
  );
};
