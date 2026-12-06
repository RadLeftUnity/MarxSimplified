import React, { useMemo, useState, useRef, useEffect } from 'react';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldAtlas from 'world-atlas/countries-110m.json';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  X,
  Landmark,
  ChevronRight,
  Layers,
} from 'lucide-react';
import { CATEGORY_LABELS, type CountryData } from '../data/history';
import {
  GEO_ID_TO_COUNTRY_IDS,
  GEO_NAME_TO_COUNTRY_IDS,
  MAP_ISLAND_PINS,
  resolveCountriesByIds,
} from '../data/history/mapMapping';
import { FormattedText } from './FormattedText';

interface WorldHistoryMapProps {
  allCountries: CountryData[];
  filteredCountries: CountryData[];
  onSelectCountry: (id: string) => void;
}

interface CountryFeatureProperties {
  name?: string;
}

interface HoverInfo {
  label: string;
  states: CountryData[];
  x: number;
  y: number;
}

const MAP_WIDTH = 980;
const MAP_HEIGHT = 500;

function getTruncatedBlurb(text: string, maxLength: number = 175): string {
  if (!text) return '';
  const firstParagraph = text.split(/\n\s*\n/)[0].trim();
  if (firstParagraph.length <= maxLength) return firstParagraph;
  const truncated = firstParagraph.slice(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');
  return `${lastSpace > 0 ? truncated.slice(0, lastSpace) : truncated}...`;
}

export const WorldHistoryMap: React.FC<WorldHistoryMapProps> = ({
  allCountries,
  filteredCountries,
  onSelectCountry,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; tx: number; ty: number } | null>(null);
  const didDragRef = useRef(false);

  const [zoom, setZoom] = useState(1);
  const [translate, setTranslate] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [hoverInfo, setHoverInfo] = useState<HoverInfo | null>(null);
  const [previewStates, setPreviewStates] = useState<CountryData[] | null>(null);
  const [previewIndex, setPreviewIndex] = useState(0);

  const allById = useMemo(
    () => new Map(allCountries.map((c) => [c.id, c])),
    [allCountries]
  );

  const filteredById = useMemo(
    () => new Map(filteredCountries.map((c) => [c.id, c])),
    [filteredCountries]
  );

  const projection = useMemo(
    () =>
      geoNaturalEarth1()
        .scale(178)
        .translate([MAP_WIDTH / 2, MAP_HEIGHT / 2 + 16]),
    []
  );

  const pathGenerator = useMemo(() => geoPath(projection), [projection]);

  const geoFeatures = useMemo(() => {
    const topology = worldAtlas as unknown as Topology<{
      countries: GeometryCollection<CountryFeatureProperties>;
    }>;
    const geojson = feature(topology, topology.objects.countries);
    return geojson.features.filter((f) => String(f.id) !== '010'); // Exclude Antarctica for cleaner framing
  }, []);

  const projectedPins = useMemo(() => {
    return MAP_ISLAND_PINS.map((pin) => {
      const coords = projection(pin.coordinates);
      return coords ? { ...pin, x: coords[0], y: coords[1] } : null;
    }).filter((p): p is NonNullable<typeof p> => p !== null);
  }, [projection]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && previewStates) {
        setPreviewStates(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewStates]);

  const clampTranslate = (nx: number, ny: number, scale: number) => {
    if (scale <= 1) return { x: 0, y: 0 };
    const maxOffsetX = ((scale - 1) * MAP_WIDTH) / 2 + 80;
    const maxOffsetY = ((scale - 1) * MAP_HEIGHT) / 2 + 60;
    return {
      x: Math.max(-maxOffsetX, Math.min(maxOffsetX, nx)),
      y: Math.max(-maxOffsetY, Math.min(maxOffsetY, ny)),
    };
  };

  const handleZoomChange = (delta: number) => {
    setZoom((prev) => {
      const next = Math.max(1, Math.min(7, Number((prev + delta).toFixed(2))));
      setTranslate((t) => clampTranslate(t.x, t.y, next));
      return next;
    });
  };

  const handleResetView = () => {
    setZoom(1);
    setTranslate({ x: 0, y: 0 });
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.35 : -0.35;
    handleZoomChange(delta);
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0) return;
    didDragRef.current = false;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      tx: translate.x,
      ty: translate.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragStartRef.current || !containerRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      didDragRef.current = true;
      const rect = containerRef.current.getBoundingClientRect();
      const scaleFactor = MAP_WIDTH / Math.max(1, rect.width);
      setTranslate(
        clampTranslate(
          dragStartRef.current.tx + dx * scaleFactor,
          dragStartRef.current.ty + dy * scaleFactor,
          zoom
        )
      );
    }
  };

  const handlePointerUp = () => {
    dragStartRef.current = null;
  };

  const openStatesPreview = (states: CountryData[]) => {
    if (didDragRef.current || states.length === 0) return;
    setPreviewStates(states);
    setPreviewIndex(0);
    setHoverInfo(null);
  };

  const updateTooltipPosition = (
    e: React.MouseEvent,
    label: string,
    states: CountryData[]
  ) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setHoverInfo({
      label,
      states,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const getCategoryClass = (states: CountryData[], isFilteredMatch: boolean) => {
    if (states.length === 0) return 'map-country-uncovered';
    if (!isFilteredMatch) return 'map-country-dimmed';
    const primary = states[0];
    return `map-country-active map-cat-${primary.category}`;
  };

  const activePreview = previewStates ? previewStates[previewIndex] || previewStates[0] : null;

  return (
    <div className="world-map-wrapper glass-panel" ref={containerRef}>
      {/* Zoom & Pan Controls */}
      <div className="world-map-controls">
        <button
          type="button"
          className="world-map-ctrl-btn"
          onClick={() => handleZoomChange(0.5)}
          title="Zoom in"
          aria-label="Zoom in"
        >
          <ZoomIn className="btn-small-icon" />
        </button>
        <button
          type="button"
          className="world-map-ctrl-btn"
          onClick={() => handleZoomChange(-0.5)}
          title="Zoom out"
          aria-label="Zoom out"
        >
          <ZoomOut className="btn-small-icon" />
        </button>
        <button
          type="button"
          className="world-map-ctrl-btn"
          onClick={handleResetView}
          title="Reset map view"
          aria-label="Reset map view"
        >
          <RotateCcw className="btn-small-icon" />
        </button>
      </div>

      {/* Category Legend */}
      <div className="world-map-legend">
        <span className="legend-item">
          <span className="legend-swatch swatch-aes" />
          AES / Socialist
        </span>
        <span className="legend-item">
          <span className="legend-swatch swatch-global-south" />
          Global South
        </span>
        <span className="legend-item">
          <span className="legend-swatch swatch-global-north" />
          Global North
        </span>
        <span className="legend-item">
          <span className="legend-swatch swatch-multi" />
          Multiple Eras
        </span>
      </div>

      {/* Interactive SVG Map */}
      <div className="world-map-viewport" onWheel={handleWheel}>
        <svg
          viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
          className="world-map-svg"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={() => {
            handlePointerUp();
            setHoverInfo(null);
          }}
        >
          <g
            transform={`translate(${MAP_WIDTH / 2 + translate.x}, ${MAP_HEIGHT / 2 + translate.y}) scale(${zoom}) translate(${-MAP_WIDTH / 2}, ${-MAP_HEIGHT / 2})`}
          >
            {geoFeatures.map((geo, idx) => {
              const geoId = geo.id !== undefined ? String(geo.id).padStart(3, '0') : '';
              const geoName = geo.properties?.name || '';
              const mappedIds =
                (geoId ? GEO_ID_TO_COUNTRY_IDS[geoId] : undefined) ||
                (geoName ? GEO_NAME_TO_COUNTRY_IDS[geoName] : undefined) ||
                [];
              const allMatched = resolveCountriesByIds(mappedIds, allById);
              const filteredMatched = resolveCountriesByIds(mappedIds, filteredById);
              const displayStates = filteredMatched.length > 0 ? filteredMatched : allMatched;
              const isFilteredMatch = filteredMatched.length > 0;
              const hasMulti = filteredMatched.length > 1;
              const d = pathGenerator(geo) || '';
              const geoLabel = geo.properties?.name || displayStates[0]?.shortName || 'Territory';

              return (
                <path
                  key={`${geoId || 'geo'}-${idx}`}
                  d={d}
                  className={`world-map-path ${getCategoryClass(allMatched, isFilteredMatch)} ${hasMulti ? 'map-country-multi' : ''}`}
                  onMouseMove={(e) => {
                    updateTooltipPosition(e, geoLabel, displayStates);
                  }}
                  onClick={() => {
                    if (isFilteredMatch) {
                      openStatesPreview(filteredMatched);
                    } else if (allMatched.length > 0) {
                      openStatesPreview(allMatched);
                    }
                  }}
                />
              );
            })}

            {/* Micro-state and Island Territory Pins */}
            {projectedPins.map((pin) => {
              const allMatched = resolveCountriesByIds(pin.countryIds, allById);
              const filteredMatched = resolveCountriesByIds(pin.countryIds, filteredById);
              const displayStates = filteredMatched.length > 0 ? filteredMatched : allMatched;
              const isFilteredMatch = filteredMatched.length > 0;
              if (allMatched.length === 0) return null;

              const cat = (filteredMatched[0] || allMatched[0]).category;
              const radius = Math.max(2.6, 4.2 / Math.sqrt(zoom));

              return (
                <circle
                  key={pin.id}
                  cx={pin.x}
                  cy={pin.y}
                  r={radius}
                  className={`world-map-pin ${isFilteredMatch ? `pin-cat-${cat}` : 'pin-dimmed'}`}
                  onMouseMove={(e) => updateTooltipPosition(e, pin.label, displayStates)}
                  onClick={(e) => {
                    e.stopPropagation();
                    openStatesPreview(displayStates);
                  }}
                />
              );
            })}
          </g>
        </svg>
      </div>

      {/* Hover Tooltip */}
      {hoverInfo && !previewStates && (
        <div
          className="world-map-tooltip"
          style={{
            left: Math.min(hoverInfo.x + 14, (containerRef.current?.clientWidth || 600) - 220),
            top: Math.max(10, hoverInfo.y - 12),
          }}
        >
          <div className="tooltip-title">{hoverInfo.label}</div>
          {hoverInfo.states.length > 0 ? (
            <>
              <div className="tooltip-states">
                {hoverInfo.states.map((s) => (
                  <span key={s.id} className="tooltip-state-chip">
                    {s.shortName}
                    {s.isHistoricState ? ' (Historic)' : ''}
                  </span>
                ))}
              </div>
              {hoverInfo.states.length > 1 && (
                <div className="tooltip-hint">Click to choose between {hoverInfo.states.length} states</div>
              )}
            </>
          ) : (
            <div className="tooltip-missing">Not yet in archive</div>
          )}
        </div>
      )}

      {/* Country Preview Popup Modal */}
      {activePreview && previewStates && (
        <div
          className="world-map-preview-backdrop"
          onClick={() => setPreviewStates(null)}
        >
          <div
            className="world-map-preview-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`${activePreview.name} preview`}
          >
            <button
              type="button"
              className="world-map-preview-close"
              onClick={() => setPreviewStates(null)}
              aria-label="Close preview"
            >
              <X className="btn-small-icon" />
            </button>

            {/* Former / Co-located State Switcher */}
            {previewStates.length > 1 && (
              <div className="world-map-state-switcher">
                <div className="switcher-label">
                  <Layers className="btn-tiny-icon text-gold" />
                  <span>Multiple states occupied this territory:</span>
                </div>
                <div className="switcher-pills">
                  {previewStates.map((state, idx) => (
                    <button
                      key={state.id}
                      type="button"
                      className={`switcher-pill ${idx === previewIndex ? 'active' : ''}`}
                      onClick={() => setPreviewIndex(idx)}
                    >
                      {state.flagUrl ? (
                        <img
                          src={state.flagUrl}
                          alt=""
                          className="switcher-pill-flag"
                          onError={(e) => {
                            (e.currentTarget as HTMLElement).style.display = 'none';
                          }}
                        />
                      ) : (
                        <span>{state.flagEmoji}</span>
                      )}
                      <span>{state.shortName}</span>
                      {state.isHistoricState && (
                        <span className="switcher-historic-tag">Historic</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Preview Card matching Country Thumbnail Layout */}
            <div
              className="country-card map-preview-card"
              onClick={() => onSelectCountry(activePreview.id)}
            >
              <div className="card-image-container">
                {activePreview.isHistoricState && (
                  <span className="card-historic-badge">
                    <Landmark style={{ width: 11, height: 11 }} /> Historic State
                  </span>
                )}
                {activePreview.coverImage && (
                  <img
                    src={activePreview.coverImage}
                    alt={activePreview.name}
                    className="card-cover-img"
                  />
                )}
                <div className="card-image-overlay" />

                <div className={`country-card-fixed-banner category-banner-${activePreview.category}`}>
                  <div className="banner-categories-list">
                    {(activePreview.categories || [activePreview.category]).map((cat) => (
                      <span key={cat} className="banner-category-tag">
                        {CATEGORY_LABELS[cat]?.label || 'State History'}
                      </span>
                    ))}
                  </div>
                  <span className="banner-era-tag">{activePreview.era}</span>
                </div>
              </div>

              <div className="card-content-body">
                <div className="card-title-row">
                  <span className="card-flag-inline">
                    {activePreview.flagUrl ? (
                      <img
                        src={activePreview.flagUrl}
                        alt={`${activePreview.name} Flag`}
                        className="card-flag-inline-img"
                        onError={(e) => {
                          const target = e.currentTarget;
                          target.style.display = 'none';
                          if (target.parentElement) {
                            target.parentElement.innerText = activePreview.flagEmoji;
                          }
                        }}
                      />
                    ) : (
                      activePreview.flagEmoji
                    )}
                  </span>
                  <h3 className="card-country-name">{activePreview.name}</h3>
                </div>

                <div className="card-blurb-text">
                  <FormattedText
                    text={getTruncatedBlurb(activePreview.overviewText, 175)}
                    highlightJargon={false}
                  />
                </div>

                <div className="card-footer-action">
                  <span className="action-text">Explore Timeline and History</span>
                  <ChevronRight className="btn-small-icon" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
