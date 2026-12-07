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
  Crosshair,
} from 'lucide-react';
import {
  CATEGORY_LABELS,
  IMPERIALISM_RELATIONS,
  ALLIED_RELATIONS,
  type CountryData,
  type ImperialismRelation,
  type AlliedRelation,
} from '../data/history';
import {
  GEO_ID_TO_COUNTRY_IDS,
  GEO_NAME_TO_COUNTRY_IDS,
  MAP_ISLAND_PINS,
  resolveCountriesByIds,
} from '../data/history/mapMapping';
import { FormattedText } from './FormattedText';

export interface ArrowSelectPayload {
  countryId: string;
  direction: 'imperialising' | 'imperialised-by' | 'allied';
  relationId: string;
  status: 'current' | 'former';
}

interface WorldHistoryMapProps {
  allCountries: CountryData[];
  filteredCountries: CountryData[];
  onSelectCountry: (id: string) => void;
  onSelectArrowRelation?: (payload: ArrowSelectPayload) => void;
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

interface HoveredRelationInfo {
  relation: ImperialismRelation;
  x: number;
  y: number;
}

interface HoveredAlliedInfo {
  relation: AlliedRelation;
  x: number;
  y: number;
}

const COUNTRY_MAINLAND_COORDS: Record<string, [number, number]> = {
  usa: [-98.5, 39.8],
  france: [2.2, 46.2],
  uk: [-1.8, 52.8],
  ussr: [37.6, 55.7],
  russia: [37.6, 55.7],
  japan: [138.2, 36.2],
  china: [104.2, 35.8],
  chile: [-70.6, -33.4],
  indonesia: [113.9, -2.5],
  canada: [-106.3, 56.1],
  'venezuela-bolivarian': [-66.6, 6.4],
  venezuela: [-66.6, 6.4],
  'south-korea': [127.8, 36.5],
  drc: [23.6, -2.9],
  argentina: [-63.6, -38.4],
  india: [78.9, 20.6],
  iran: [53.7, 32.4],
  guatemala: [-90.2, 15.8],
  vietnam: [108.3, 14.1],
  algeria: [1.7, 28.0],
  niger: [8.1, 17.6],
  philippines: [121.8, 12.9],
  cuba: [-79.5, 21.5],
  haiti: [-72.3, 19.0],
  'puerto-rico': [-66.5, 18.2],
  palestine: [35.2, 31.9],
  brazil: [-51.9, -14.2],
  israel: [34.9, 31.4],
  angola: [17.9, -11.2],
  'burkina-faso': [-1.6, 12.2],
  'south-africa': [24.0, -29.0],
  dprk: [127.5, 40.3],
  iraq: [43.7, 33.2],
  syria: [38.9, 34.8],
  colombia: [-74.3, 4.6],
  mexico: [-102.5, 23.6],
  peru: [-75.0, -9.2],
  australia: [133.8, -25.3],
  panama: [-80.8, 8.5],
  libya: [17.2, 26.3],
  ireland: [-8.2, 53.4],
  kenya: [37.9, 0.0],
  egypt: [30.8, 26.8],
  nigeria: [8.7, 9.1],
  senegal: [-14.5, 14.5],
  taiwan: [121.0, 23.7],
  mali: [-3.9, 17.6],
  guinea: [-10.9, 10.7],
  'congo-modern': [15.8, -0.2],
  ghana: [-1.0, 7.9],
  'sierra-leone': [-11.8, 8.5],
  morocco: [-7.1, 31.8],
  zimbabwe: [29.2, -19.0],
  ethiopia: [40.5, 9.1],
  tanzania: [34.9, -6.4],
  'french-guiana': [-53.12, 3.93],
  norway: [9.5, 61.5],
  denmark: [9.5, 56.2],
  sweden: [16.5, 62.0],
  finland: [26.0, 64.0],
  iceland: [-19.0, 64.9],
  greenland: [-42.6, 71.7],
  ukraine: [31.2, 49.0],
  sudan: [30.2, 15.5],
  'south-sudan': [31.3, 6.8],
  uae: [54.3, 24.4],
};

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
  onSelectArrowRelation,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; tx: number; ty: number } | null>(null);
  const didDragRef = useRef(false);

  const [zoom, setZoom] = useState(1);
  const [translate, setTranslate] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [hoverInfo, setHoverInfo] = useState<HoverInfo | null>(null);
  const [hoveredRelation, setHoveredRelation] = useState<HoveredRelationInfo | null>(null);
  const [hoveredAllied, setHoveredAllied] = useState<HoveredAlliedInfo | null>(null);
  const [imperialismMode, setImperialismMode] = useState<'current' | 'former' | 'all' | 'off'>('off');
  const [showSolidarityArrows, setShowSolidarityArrows] = useState<boolean>(false);
  const [showImperialistBlocArrows, setShowImperialistBlocArrows] = useState<boolean>(false);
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
    const features: typeof geojson.features = [];

    for (const f of geojson.features) {
      if (String(f.id) === '010') continue; // Exclude Antarctica for cleaner framing

      // Split French Guiana (western hemisphere polygon) out of France's MultiPolygon (id 250)
      if (String(f.id) === '250' && f.geometry.type === 'MultiPolygon') {
        const guianaPolys = f.geometry.coordinates.filter(
          (poly) => poly[0]?.[0]?.[0] !== undefined && poly[0][0][0] < -30
        );
        const metroPolys = f.geometry.coordinates.filter(
          (poly) => poly[0]?.[0]?.[0] === undefined || poly[0][0][0] >= -30
        );

        if (metroPolys.length > 0) {
          features.push({
            ...f,
            geometry: { ...f.geometry, coordinates: metroPolys },
          });
        }
        if (guianaPolys.length > 0) {
          features.push({
            ...f,
            id: '254',
            properties: { ...f.properties, name: 'French Guiana' },
            geometry: { ...f.geometry, coordinates: guianaPolys },
          });
        }
        continue;
      }

      features.push(f);
    }

    return features;
  }, []);

  const projectedPins = useMemo(() => {
    return MAP_ISLAND_PINS.map((pin) => {
      const coords = projection(pin.coordinates);
      return coords ? { ...pin, x: coords[0], y: coords[1] } : null;
    }).filter((p): p is NonNullable<typeof p> => p !== null);
  }, [projection]);

  const countryPointById = useMemo(() => {
    const map = new Map<string, [number, number]>();

    for (const geo of geoFeatures) {
      const geoId = geo.id !== undefined ? String(geo.id).padStart(3, '0') : '';
      const geoName = geo.properties?.name || '';
      const mappedIds =
        (geoId ? GEO_ID_TO_COUNTRY_IDS[geoId] : undefined) ||
        (geoName ? GEO_NAME_TO_COUNTRY_IDS[geoName] : undefined) ||
        [];
      if (mappedIds.length === 0) continue;
      const centroid = pathGenerator.centroid(geo);
      if (!Number.isFinite(centroid[0]) || !Number.isFinite(centroid[1])) continue;
      for (const cid of mappedIds) {
        if (!map.has(cid)) {
          map.set(cid, [centroid[0], centroid[1]]);
        }
      }
    }

    for (const pin of projectedPins) {
      for (const cid of pin.countryIds) {
        map.set(cid, [pin.x, pin.y]);
      }
    }

    for (const [cid, lonLat] of Object.entries(COUNTRY_MAINLAND_COORDS)) {
      const pt = projection(lonLat);
      if (pt) {
        map.set(cid, [pt[0], pt[1]]);
      }
    }

    return map;
  }, [geoFeatures, pathGenerator, projectedPins, projection]);

  const visibleRelations = useMemo(() => {
    if (imperialismMode === 'off') return [];
    return IMPERIALISM_RELATIONS.filter((rel) => {
      if (imperialismMode !== 'all' && rel.status !== imperialismMode) return false;
      return countryPointById.has(rel.imperialiserId) && countryPointById.has(rel.imperialisedId);
    });
  }, [imperialismMode, countryPointById]);

  const visibleAllied = useMemo(() => {
    if (!showSolidarityArrows && !showImperialistBlocArrows) return [];
    return ALLIED_RELATIONS.filter((rel) => {
      const isBloc = rel.alignmentType === 'Imperialist Bloc';
      if (isBloc && !showImperialistBlocArrows) return false;
      if (!isBloc && !showSolidarityArrows) return false;
      if (imperialismMode === 'current' && rel.status !== 'current') return false;
      if (imperialismMode === 'former' && rel.status !== 'former') return false;
      return countryPointById.has(rel.countryAId) && countryPointById.has(rel.countryBId);
    });
  }, [showSolidarityArrows, showImperialistBlocArrows, imperialismMode, countryPointById]);

  const isAllArrowsOff =
    imperialismMode === 'off' && !showSolidarityArrows && !showImperialistBlocArrows;

  const focusedCountryIds = useMemo(() => {
    const set = new Set<string>();
    if (!hoveredRelation && !hoveredAllied && hoverInfo && hoverInfo.states.length > 0) {
      hoverInfo.states.forEach((s) => set.add(s.id));
    }
    return set;
  }, [hoverInfo, hoveredRelation, hoveredAllied]);

  const hasFocusedRelation = useMemo(() => {
    if (hoveredRelation || hoveredAllied) return true;
    if (focusedCountryIds.size === 0) return false;
    return (
      visibleRelations.some(
        (r) => focusedCountryIds.has(r.imperialiserId) || focusedCountryIds.has(r.imperialisedId)
      ) ||
      visibleAllied.some(
        (r) => focusedCountryIds.has(r.countryAId) || focusedCountryIds.has(r.countryBId)
      )
    );
  }, [hoveredRelation, hoveredAllied, focusedCountryIds, visibleRelations, visibleAllied]);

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

      {/* Imperialism Flows Mode Toggle */}
      <div className="world-map-imperial-toggle" role="group" aria-label="Imperialism flow arrows filter">
        <span className="imperial-toggle-label">
          <Crosshair className="btn-tiny-icon text-gold" />
          <span>Imperialism Arrows:</span>
        </span>
        {(
          [
            { id: 'current', label: 'Current' },
            { id: 'former', label: 'Former' },
          ] as const
        ).map((opt) => (
          <button
            key={opt.id}
            type="button"
            className={`imperial-toggle-btn ${imperialismMode === opt.id ? 'active' : ''}`}
            onClick={() => setImperialismMode((prev) => (prev === opt.id ? 'off' : opt.id))}
          >
            {opt.label}
          </button>
        ))}
        <button
          type="button"
          className={`imperial-toggle-btn solidarity-btn ${showSolidarityArrows ? 'active' : ''}`}
          onClick={() => setShowSolidarityArrows((prev) => !prev)}
          title="Toggle green anti-imperialist solidarity arrows"
        >
          Solidarity
        </button>
        <button
          type="button"
          className={`imperial-toggle-btn bloc-btn ${showImperialistBlocArrows ? 'active' : ''}`}
          onClick={() => setShowImperialistBlocArrows((prev) => !prev)}
          title="Toggle blue imperialist bloc ally arrows"
        >
          Imperialist Bloc
        </button>
        <button
          type="button"
          className={`imperial-toggle-btn ${imperialismMode === 'all' && showSolidarityArrows && showImperialistBlocArrows ? 'active' : ''}`}
          onClick={() => {
            setImperialismMode('all');
            setShowSolidarityArrows(true);
            setShowImperialistBlocArrows(true);
          }}
          title="Show all imperialism, solidarity, and imperialist bloc arrows"
        >
          All
        </button>
        <button
          type="button"
          className={`imperial-toggle-btn ${isAllArrowsOff ? 'active' : ''}`}
          onClick={() => {
            setImperialismMode('off');
            setShowSolidarityArrows(false);
            setShowImperialistBlocArrows(false);
          }}
          title="Turn off all map arrows"
        >
          Off
        </button>
      </div>

      {/* Category Legend */}
      <div className="world-map-legend">
        <span className="legend-item">
          <span className="legend-swatch swatch-aes" />
          AES / Socialist
        </span>
        <span className="legend-item">
          <span className="legend-swatch swatch-anti-imperialist" />
          Anti-Imperialist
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
        {imperialismMode !== 'off' && (
          <>
            {(imperialismMode === 'current' || imperialismMode === 'all') && (
              <span className="legend-item">
                <span className="legend-line line-current" />
                Current Imperialism
              </span>
            )}
            {(imperialismMode === 'former' || imperialismMode === 'all') && (
              <span className="legend-item">
                <span className="legend-line line-former" />
                Former Imperialism
              </span>
            )}
          </>
        )}
        {imperialismMode !== 'off' && showSolidarityArrows && (
          <span className="legend-item">
            <span className="legend-line line-solidarity" />
            Anti-Imperialist Solidarity
          </span>
        )}
        {imperialismMode !== 'off' && showImperialistBlocArrows && (
          <span className="legend-item">
            <span className="legend-line line-bloc" />
            Imperialist Bloc
          </span>
        )}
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
            setHoveredRelation(null);
            setHoveredAllied(null);
          }}
        >
          <defs>
            <marker
              id="imperial-arrow-current"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#f87171" />
            </marker>
            <marker
              id="imperial-arrow-former"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#fbbf24" />
            </marker>
            <marker
              id="allied-arrow-solidarity"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#4ade80" />
            </marker>
            <marker
              id="allied-arrow-bloc"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#38bdf8" />
            </marker>
          </defs>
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

            {/* Curved Imperialism Flow Arrows */}
            {visibleRelations.map((rel) => {
              const start = countryPointById.get(rel.imperialiserId);
              const end = countryPointById.get(rel.imperialisedId);
              if (!start || !end) return null;

              const [x1, y1] = start;
              const [x2, y2] = end;
              const dx = x2 - x1;
              const dy = y2 - y1;
              const dist = Math.hypot(dx, dy);
              if (dist < 1) return null;

              const mx = (x1 + x2) / 2;
              const my = (y1 + y2) / 2;
              const curveOffset = Math.min(90, Math.max(18, dist * 0.24));
              // Perpendicular unit vector, preferring upward arc when possible
              let nx = -dy / dist;
              let ny = dx / dist;
              if (ny > 0) {
                nx = -nx;
                ny = -ny;
              }
              const cx = mx + nx * curveOffset;
              const cy = my + ny * curveOffset;
              const pathD = `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;

              const isDirectlyFocused = hoveredRelation
                ? hoveredRelation.relation.id === rel.id
                : !hoveredAllied &&
                  (focusedCountryIds.has(rel.imperialiserId) ||
                    focusedCountryIds.has(rel.imperialisedId));
              const isDimmed = hasFocusedRelation && !isDirectlyFocused;

              return (
                <g
                  key={rel.id}
                  className={`imperial-arrow-group ${isDimmed ? 'dimmed' : ''} ${isDirectlyFocused ? 'focused' : ''}`}
                >
                  <path
                    d={pathD}
                    fill="none"
                    className={`imperial-arrow-path status-${rel.status}`}
                    strokeWidth={(isDirectlyFocused ? 2.4 : 1.55) / Math.sqrt(zoom)}
                    strokeDasharray={rel.status === 'former' ? `${5 / Math.sqrt(zoom)} ${3 / Math.sqrt(zoom)}` : undefined}
                    markerEnd={
                      rel.status === 'current'
                        ? 'url(#imperial-arrow-current)'
                        : 'url(#imperial-arrow-former)'
                    }
                  />
                  <path
                    d={pathD}
                    fill="none"
                    stroke="transparent"
                    strokeWidth={11 / Math.sqrt(zoom)}
                    className="imperial-arrow-hit"
                    onMouseMove={(e) => {
                      e.stopPropagation();
                      if (!containerRef.current) return;
                      const rect = containerRef.current.getBoundingClientRect();
                      setHoverInfo(null);
                      setHoveredRelation({
                        relation: rel,
                        x: e.clientX - rect.left,
                        y: e.clientY - rect.top,
                      });
                    }}
                    onMouseLeave={() => setHoveredRelation(null)}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (didDragRef.current) return;
                      setHoveredRelation(null);
                      const preferImperialiser =
                        filteredById.size < allCountries.length &&
                        filteredById.has(rel.imperialiserId) &&
                        !filteredById.has(rel.imperialisedId);
                      const useTarget = !preferImperialiser && allById.has(rel.imperialisedId);
                      if (onSelectArrowRelation) {
                        onSelectArrowRelation({
                          countryId: useTarget ? rel.imperialisedId : rel.imperialiserId,
                          direction: useTarget ? 'imperialised-by' : 'imperialising',
                          relationId: rel.id,
                          status: rel.status,
                        });
                        return;
                      }
                      const targetCountry = allById.get(rel.imperialisedId);
                      if (targetCountry) {
                        openStatesPreview([targetCountry]);
                      }
                    }}
                  />
                </g>
              );
            })}

            {/* Curved Green Allied Relationship Arrows */}
            {visibleAllied.map((rel) => {
              const start = countryPointById.get(rel.countryAId);
              const end = countryPointById.get(rel.countryBId);
              if (!start || !end) return null;

              const [x1, y1] = start;
              const [x2, y2] = end;
              const dx = x2 - x1;
              const dy = y2 - y1;
              const dist = Math.hypot(dx, dy);
              if (dist < 1) return null;

              const mx = (x1 + x2) / 2;
              const my = (y1 + y2) / 2;
              const curveOffset = Math.min(85, Math.max(18, dist * 0.22));
              let nx = -dy / dist;
              let ny = dx / dist;
              if (ny < 0) {
                nx = -nx;
                ny = -ny;
              }
              const cx = mx + nx * curveOffset;
              const cy = my + ny * curveOffset;
              const pathD = `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;

              const isDirectlyFocused = hoveredAllied
                ? hoveredAllied.relation.id === rel.id
                : !hoveredRelation &&
                  (focusedCountryIds.has(rel.countryAId) ||
                    focusedCountryIds.has(rel.countryBId));
              const isDimmed = hasFocusedRelation && !isDirectlyFocused;

              const isBloc = rel.alignmentType === 'Imperialist Bloc';
              return (
                <g
                  key={rel.id}
                  className={`imperial-arrow-group ${isDimmed ? 'dimmed' : ''} ${isDirectlyFocused ? 'focused' : ''}`}
                >
                  <path
                    d={pathD}
                    fill="none"
                    className={`allied-arrow-path ${isBloc ? 'type-bloc' : 'type-solidarity'} status-${rel.status}`}
                    strokeWidth={(isDirectlyFocused ? 2.4 : 1.5) / Math.sqrt(zoom)}
                    strokeDasharray={rel.status === 'former' ? `${5 / Math.sqrt(zoom)} ${3 / Math.sqrt(zoom)}` : undefined}
                    markerEnd={isBloc ? 'url(#allied-arrow-bloc)' : 'url(#allied-arrow-solidarity)'}
                    markerStart={isBloc ? 'url(#allied-arrow-bloc)' : 'url(#allied-arrow-solidarity)'}
                  />
                  <path
                    d={pathD}
                    fill="none"
                    stroke="transparent"
                    strokeWidth={11 / Math.sqrt(zoom)}
                    className="imperial-arrow-hit"
                    onMouseMove={(e) => {
                      e.stopPropagation();
                      if (!containerRef.current) return;
                      const rect = containerRef.current.getBoundingClientRect();
                      setHoverInfo(null);
                      setHoveredRelation(null);
                      setHoveredAllied({
                        relation: rel,
                        x: e.clientX - rect.left,
                        y: e.clientY - rect.top,
                      });
                    }}
                    onMouseLeave={() => setHoveredAllied(null)}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (didDragRef.current) return;
                      setHoveredAllied(null);
                      const preferA =
                        filteredById.size < allCountries.length &&
                        filteredById.has(rel.countryAId) &&
                        !filteredById.has(rel.countryBId);
                      const chosenId =
                        !preferA && allById.has(rel.countryBId) ? rel.countryBId : rel.countryAId;
                      if (onSelectArrowRelation) {
                        onSelectArrowRelation({
                          countryId: chosenId,
                          direction: 'allied',
                          relationId: rel.id,
                          status: rel.status,
                        });
                        return;
                      }
                      const partner = allById.get(rel.countryBId) || allById.get(rel.countryAId);
                      if (partner) {
                        openStatesPreview([partner]);
                      }
                    }}
                  />
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      {/* Hover Tooltip for Green Allied Arrow */}
      {hoveredAllied && !previewStates && (
        <div
          className="world-map-tooltip world-map-imperial-tooltip"
          style={{
            left: Math.min(hoveredAllied.x + 14, (containerRef.current?.clientWidth || 600) - 290),
            top: Math.max(10, hoveredAllied.y - 12),
          }}
        >
          <div className="imperial-tooltip-header">
            <span
              className={`imperial-status-pill ${
                hoveredAllied.relation.alignmentType === 'Imperialist Bloc'
                  ? 'status-bloc'
                  : 'status-solidarity'
              }`}
            >
              {hoveredAllied.relation.alignmentType}
            </span>
            <span className="imperial-era-text">{hoveredAllied.relation.era}</span>
          </div>
          <div className="tooltip-title">
            {allById.get(hoveredAllied.relation.countryAId)?.shortName || hoveredAllied.relation.countryAId}
            {' ↔ '}
            {allById.get(hoveredAllied.relation.countryBId)?.shortName || hoveredAllied.relation.countryBId}
          </div>
          <div className="imperial-tooltip-sub">{hoveredAllied.relation.title}</div>
          <div className="imperial-tooltip-detail">
            <strong>Shared Purpose:</strong> {hoveredAllied.relation.sharedPurpose}
          </div>
          <div className="imperial-tooltip-detail">
            <strong>Mechanisms:</strong> {hoveredAllied.relation.mechanisms.slice(0, 3).join(', ')}
          </div>
          <div className="tooltip-hint">Click arrow to view Imperialism dossier</div>
        </div>
      )}

      {/* Hover Tooltip for Curved Imperialism Arrow */}
      {hoveredRelation && !previewStates && (
        <div
          className="world-map-tooltip world-map-imperial-tooltip"
          style={{
            left: Math.min(hoveredRelation.x + 14, (containerRef.current?.clientWidth || 600) - 290),
            top: Math.max(10, hoveredRelation.y - 12),
          }}
        >
          <div className="imperial-tooltip-header">
            <span className={`imperial-status-pill status-${hoveredRelation.relation.status}`}>
              {hoveredRelation.relation.status === 'current' ? 'Current Imperialism' : 'Former Imperialism'}
            </span>
            <span className="imperial-era-text">{hoveredRelation.relation.era}</span>
          </div>
          <div className="tooltip-title">
            {allById.get(hoveredRelation.relation.imperialiserId)?.shortName || hoveredRelation.relation.imperialiserId}
            {' → '}
            {allById.get(hoveredRelation.relation.imperialisedId)?.shortName || hoveredRelation.relation.imperialisedId}
          </div>
          <div className="imperial-tooltip-sub">{hoveredRelation.relation.title}</div>
          <div className="imperial-tooltip-detail">
            <strong>Targeted For:</strong> {hoveredRelation.relation.imperialisedFor}
          </div>
          <div className="imperial-tooltip-detail">
            <strong>Corporations and Schemes:</strong> {hoveredRelation.relation.mechanisms.slice(0, 3).join(', ')}
          </div>
          <div className="tooltip-hint">Click arrow to view Imperialism dossier</div>
        </div>
      )}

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
