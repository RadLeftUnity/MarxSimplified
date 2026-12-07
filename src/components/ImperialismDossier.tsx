import React, { useState, useMemo } from 'react';
import {
  Building2,
  DollarSign,
  Shield,
  Handshake,
  ChevronRight,
  ArrowRight,
  Clock,
  Layers,
} from 'lucide-react';
import type {
  CountryData,
  ImperialismRelation,
  AlliedRelation,
  ImperialismMechanismItem,
  ImperialismMechanismSector,
} from '../data/history';
import { FormattedText } from './FormattedText';

interface ImperialismDossierProps {
  relation: ImperialismRelation | AlliedRelation;
  partnerCountry?: CountryData;
  partnerIdOverride?: string;
  direction: 'imperialising' | 'imperialised-by' | 'allied';
  onSelectCountry: (id: string) => void;
}

type DossierSubTab = 'corporations' | 'economic' | 'military' | 'political';

const SECTOR_CLASS_MAP: Record<ImperialismMechanismSector, string> = {
  Energy: 'sector-energy',
  Finance: 'sector-finance',
  Defense: 'sector-defense',
  Agribusiness: 'sector-agribusiness',
  Technology: 'sector-tech',
  Mining: 'sector-mining',
  Manufacturing: 'sector-manufacturing',
  'Food and Beverage': 'sector-food',
  'State Scheme': 'sector-state',
  Intelligence: 'sector-intel',
};

export const ImperialismDossier: React.FC<ImperialismDossierProps> = ({
  relation,
  partnerCountry,
  partnerIdOverride,
  direction,
  onSelectCountry,
}) => {
  const [subTab, setSubTab] = useState<DossierSubTab>('corporations');
  const [sortBy, setSortBy] = useState<'sector' | 'name'>('sector');
  const [showAll, setShowAll] = useState(false);

  const corporationsList: ImperialismMechanismItem[] = useMemo(() => {
    if (relation.corporations && relation.corporations.length > 0) {
      return relation.corporations;
    }
    const purposeText = 'sharedPurpose' in relation ? relation.sharedPurpose : relation.imperialisedFor;
    return relation.mechanisms.map((m) => ({
      name: m,
      description: `Operates within ${relation.title.toLowerCase()}.`,
      whyExploitative: purposeText,
      sector: 'State Scheme' as const,
    }));
  }, [relation]);

  const sortedCorporations = useMemo(() => {
    const copy = [...corporationsList];
    if (sortBy === 'name') {
      copy.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      copy.sort((a, b) => a.sector.localeCompare(b.sector) || a.name.localeCompare(b.name));
    }
    return copy;
  }, [corporationsList, sortBy]);

  const displayedCorporations = showAll ? sortedCorporations : sortedCorporations.slice(0, 5);

  const influenceBadgeText =
    'alignmentType' in relation
      ? relation.alignmentType
      : relation.influenceLevel || (relation.status === 'current' ? 'Ongoing' : 'Ended');

  const fallbackPartnerId =
    partnerIdOverride ||
    ('imperialisedId' in relation
      ? direction === 'imperialising'
        ? relation.imperialisedId
        : relation.imperialiserId
      : relation.countryBId);
  const resolvedPartnerId = partnerCountry?.id || fallbackPartnerId;
  const partnerName = partnerCountry?.shortName || fallbackPartnerId;
  const partnerFlag = partnerCountry?.flagUrl;
  const partnerEmoji = partnerCountry?.flagEmoji || '';
  const bannerImage = partnerCountry?.coverImage;

  return (
    <div className="imperial-dossier-card glass-panel">
      {/* Header */}
      <div className="imperial-dossier-header">
        <div className="imperial-dossier-title-group">
          <button
            type="button"
            className="imperial-dossier-flag-btn"
            onClick={() => onSelectCountry(resolvedPartnerId)}
            title={`Open ${partnerName} country page`}
          >
            {partnerFlag ? (
              <img src={partnerFlag} alt={partnerName} className="imperial-dossier-flag-img" />
            ) : (
              <span className="imperial-dossier-flag-emoji">{partnerEmoji}</span>
            )}
          </button>
          <div>
            <div className="imperial-dossier-name-row">
              <h3 className="imperial-dossier-name">{partnerName}</h3>
              <button
                type="button"
                className="imperial-dossier-jump-link"
                onClick={() => onSelectCountry(resolvedPartnerId)}
              >
                <span>Open Page</span>
                <ArrowRight className="btn-tiny-icon" />
              </button>
            </div>
            <p className="imperial-dossier-subtitle">{relation.title}</p>
          </div>
        </div>

        <div className={`imperial-influence-badge status-${relation.status}`}>
          <span className="influence-dot" />
          <span>{influenceBadgeText}</span>
        </div>
      </div>

      {/* Wide Country Banner Image */}
      {bannerImage && (
        <div className="imperial-dossier-banner">
          <img src={bannerImage} alt={`${partnerName} overview`} className="imperial-dossier-banner-img" />
        </div>
      )}

      {/* Dossier Sub-Tabs */}
      <div className="imperial-subtabs-bar" role="tablist">
        <button
          type="button"
          className={`imperial-subtab-btn ${subTab === 'corporations' ? 'active' : ''}`}
          onClick={() => setSubTab('corporations')}
        >
          <Building2 className="btn-tiny-icon" />
          <span>Schemes and Corps</span>
          <span className="imperial-subtab-count">{corporationsList.length}</span>
        </button>

        <button
          type="button"
          className={`imperial-subtab-btn ${subTab === 'economic' ? 'active' : ''}`}
          onClick={() => setSubTab('economic')}
        >
          <DollarSign className="btn-tiny-icon" />
          <span>{direction === 'allied' ? 'Economic Cooperation' : 'Economic Influence'}</span>
        </button>

        <button
          type="button"
          className={`imperial-subtab-btn ${subTab === 'military' ? 'active' : ''}`}
          onClick={() => setSubTab('military')}
        >
          <Shield className="btn-tiny-icon" />
          <span>{direction === 'allied' ? 'Military Cooperation' : 'Military Presence'}</span>
        </button>

        <button
          type="button"
          className={`imperial-subtab-btn ${subTab === 'political' ? 'active' : ''}`}
          onClick={() => setSubTab('political')}
        >
          <Handshake className="btn-tiny-icon" />
          <span>{direction === 'allied' ? 'Political Alignment' : 'Political Ties'}</span>
        </button>
      </div>

      {/* Sub-Tab Body */}
      <div className="imperial-subtab-body">
        {subTab === 'corporations' && (
          <div>
            <div className="imperial-list-toolbar">
              <span className="imperial-list-heading">
                Corporate and State Mechanisms ({partnerName})
              </span>
              <label className="imperial-sort-wrap">
                <span>Sort by:</span>
                <select
                  className="imperial-sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'sector' | 'name')}
                >
                  <option value="sector">Sector</option>
                  <option value="name">Name</option>
                </select>
              </label>
            </div>

            <div className="imperial-corp-rows">
              {displayedCorporations.map((item) => (
                <div key={item.name} className="imperial-corp-row">
                  <div className="imperial-corp-main">
                    <div className="imperial-corp-name">{item.name}</div>
                    <div className="imperial-corp-desc">{item.description}</div>
                    {item.whyExploitative && (
                      <div className="imperial-corp-exploit">
                        {item.whyExploitative}
                      </div>
                    )}
                  </div>
                  <div className="imperial-corp-right">
                    <span className={`imperial-sector-pill ${SECTOR_CLASS_MAP[item.sector] || 'sector-state'}`}>
                      {item.sector}
                    </span>
                    <ChevronRight className="btn-tiny-icon imperial-row-chevron" />
                  </div>
                </div>
              ))}
            </div>

            {sortedCorporations.length > 5 && (
              <button
                type="button"
                className="imperial-view-all-btn"
                onClick={() => setShowAll((prev) => !prev)}
              >
                <Layers className="btn-tiny-icon" />
                <span>
                  {showAll
                    ? 'Show Fewer'
                    : `View All ${sortedCorporations.length} Mechanisms`}
                </span>
                <ArrowRight className="btn-tiny-icon" />
              </button>
            )}
          </div>
        )}

        {subTab === 'economic' && (
          <div className="imperial-prose-panel">
            <div className="imperial-prose-field">
              <span className="imperial-prose-label">
                {'sharedPurpose' in relation ? 'Shared Strategic Purpose' : 'Targeted and Extracted For'}
              </span>
              <FormattedText
                text={'sharedPurpose' in relation ? relation.sharedPurpose : relation.imperialisedFor}
                paragraphClassName="imperial-card-summary"
              />
            </div>
            <div className="imperial-prose-field">
              <span className="imperial-prose-label">
                {direction === 'allied' ? 'Economic Cooperation and Impact' : 'Economic Mechanisms and Impact'}
              </span>
              <FormattedText
                text={relation.economicInfluence || relation.summary}
                paragraphClassName="imperial-card-summary"
              />
            </div>
          </div>
        )}

        {subTab === 'military' && (
          <div className="imperial-prose-panel">
            <div className="imperial-prose-field">
              <span className="imperial-prose-label">
                <Clock className="btn-tiny-icon text-gold" /> Span: {relation.era}
              </span>
              <FormattedText
                text={
                  relation.militaryPresence ||
                  `Military pressure, covert operations, or base deployments associated with ${relation.title}.`
                }
                paragraphClassName="imperial-card-summary"
              />
            </div>
          </div>
        )}

        {subTab === 'political' && (
          <div className="imperial-prose-panel">
            <div className="imperial-prose-field">
              <span className="imperial-prose-label">Diplomatic Alignment and State Schemes</span>
              <FormattedText
                text={relation.politicalTies || relation.summary}
                paragraphClassName="imperial-card-summary"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
