import { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import {
  Epoch,
  HistoricalEvent,
  HistoricalRoute,
  LayerVisibility,
  Polity,
  SelectedItem,
  ThemeMode,
} from '../types/history';
import { resolvePolity } from '../data/polities';
import { GEO_LABELS, buildGraticuleGeoJSON } from '../data/geography';
import { HistoricalAdminRegion, HistoricalCity } from '../data/places';
import { HistoricalWaterway } from '../data/historicalRivers';
import { SubdivisionLine } from '../data/subdivisions';
import { HistoricalFigure } from '../data/figures';
import { assetUrl } from '../utils/assetUrl';

interface HistoryMapProps {
  epoch: Epoch;
  events: HistoricalEvent[];
  routes: HistoricalRoute[];
  adminRegions: HistoricalAdminRegion[];
  ancientCities: HistoricalCity[];
  waterways: HistoricalWaterway[];
  subdivisions: SubdivisionLine[];
  activeFigure: HistoricalFigure | null;
  figureStopIndex: number;
  layers: LayerVisibility;
  isGlobe: boolean;
  theme: ThemeMode;
  selected: SelectedItem | null;
  flyTarget: { coords: [number, number]; zoom?: number; seq: number } | null;
  onSelectPolity: (polity: Polity, rawName?: string, coords?: [number, number]) => void;
  onSelectEvent: (event: HistoricalEvent) => void;
  onSelectRoute: (route: HistoricalRoute) => void;
  onSelectFigureStop: (index: number) => void;
}

interface GeoJSONFeature {
  type: 'Feature';
  properties?: Record<string, unknown>;
  geometry: {
    type: string;
    coordinates: unknown;
  } | null;
}

interface GeoJSONCollection {
  type: 'FeatureCollection';
  features: GeoJSONFeature[];
}

const EVENT_STYLE: Record<
  HistoricalEvent['category'],
  { bg: string; emoji: string; border: string }
> = {
  war: { bg: '#dc2626', emoji: '⚔️', border: '#fef2f2' },
  politics: { bg: '#d97706', emoji: '👑', border: '#fffbeb' },
  culture: { bg: '#2563eb', emoji: '📜', border: '#eff6ff' },
  capital: { bg: '#991b1b', emoji: '🏛️', border: '#fef2f2' },
  exploration: { bg: '#7c3aed', emoji: '🧭', border: '#f5f3ff' },
};

// Compute bounding-box center & approximate area of a polygon/multipolygon's largest ring
function computeLabelCenter(
  geometry: GeoJSONFeature['geometry']
): { coords: [number, number]; area: number } | null {
  if (!geometry) return null;
  const rings: [number, number][][] = [];
  if (geometry.type === 'Polygon') {
    const coords = geometry.coordinates as [number, number][][];
    if (coords[0]) rings.push(coords[0]);
  } else if (geometry.type === 'MultiPolygon') {
    const polys = geometry.coordinates as [number, number][][][];
    for (const p of polys) {
      if (p[0]) rings.push(p[0]);
    }
  }
  if (rings.length === 0) return null;

  let bestArea = 0;
  let bestCenter: [number, number] = [0, 0];

  for (const ring of rings) {
    let minLng = Infinity;
    let maxLng = -Infinity;
    let minLat = Infinity;
    let maxLat = -Infinity;
    for (const [lng, lat] of ring) {
      if (lng < minLng) minLng = lng;
      if (lng > maxLng) maxLng = lng;
      if (lat < minLat) minLat = lat;
      if (lat > maxLat) maxLat = lat;
    }
    const w = maxLng - minLng;
    const h = maxLat - minLat;
    // Skip antimeridian-wrapping slivers
    if (w > 180) continue;
    const area = w * h;
    if (area > bestArea) {
      bestArea = area;
      bestCenter = [(minLng + maxLng) / 2, (minLat + maxLat) / 2];
    }
  }
  if (bestArea <= 0) return null;
  return { coords: bestCenter, area: bestArea };
}

export function HistoryMap({
  epoch,
  events,
  routes,
  adminRegions,
  ancientCities,
  waterways,
  subdivisions,
  activeFigure,
  figureStopIndex,
  layers,
  isGlobe,
  theme,
  selected,
  flyTarget,
  onSelectPolity,
  onSelectEvent,
  onSelectRoute,
  onSelectFigureStop,
}: HistoryMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const [mapReady, setMapReady] = useState(false);
  const [loadingBorders, setLoadingBorders] = useState(false);

  const eventMarkersRef = useRef<maplibregl.Marker[]>([]);
  const labelMarkersRef = useRef<maplibregl.Marker[]>([]);
  const geoMarkersRef = useRef<{ marker: maplibregl.Marker; minZoom: number; el: HTMLElement }[]>([]);
  const placeMarkersRef = useRef<{ marker: maplibregl.Marker; minZoom: number; el: HTMLElement }[]>([]);
  const figureMarkersRef = useRef<maplibregl.Marker[]>([]);
  const hoverPopupRef = useRef<maplibregl.Popup | null>(null);
  const borderCacheRef = useRef<Map<string, GeoJSONCollection>>(new Map());
  const [currentLabels, setCurrentLabels] = useState<
    { nameZh: string; coords: [number, number]; isChina: boolean; area: number }[]
  >([]);

  // Latest callbacks in refs for map event handlers
  const onSelectPolityRef = useRef(onSelectPolity);
  onSelectPolityRef.current = onSelectPolity;
  const onSelectRouteRef = useRef(onSelectRoute);
  onSelectRouteRef.current = onSelectRoute;
  const routesRef = useRef(routes);
  routesRef.current = routes;
  const epochYearRef = useRef(epoch.year);
  epochYearRef.current = epoch.year;

  // 1. Initialize MapLibre with self-contained vintage parchment basemap (zero modern borders!)
  useEffect(() => {
    if (!containerRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      center: [104.5, 34.5], // Default focus: China & East Asia
      zoom: 3.4,
      minZoom: 1.3,
      maxZoom: 8.5,
      attributionControl: false,
      style: {
        version: 8,
        sources: {
          land: {
            type: 'geojson',
            data: assetUrl('/data/ne_50m_land.geojson'),
          },
          lakes: {
            type: 'geojson',
            data: assetUrl('/data/ne_50m_lakes.geojson'),
          },
          rivers: {
            type: 'geojson',
            data: assetUrl('/data/ne_50m_rivers.geojson'),
          },
          graticule: {
            type: 'geojson',
            data: buildGraticuleGeoJSON(),
          },
          borders: {
            type: 'geojson',
            data: { type: 'FeatureCollection', features: [] },
          },
          subdivisions: {
            type: 'geojson',
            data: { type: 'FeatureCollection', features: [] },
          },
          waterways: {
            type: 'geojson',
            data: { type: 'FeatureCollection', features: [] },
          },
          routes: {
            type: 'geojson',
            data: { type: 'FeatureCollection', features: [] },
          },
          figureRoute: {
            type: 'geojson',
            data: { type: 'FeatureCollection', features: [] },
          },
        },
        layers: [
          {
            id: 'ocean-bg',
            type: 'background',
            paint: {
              'background-color': '#cddce2',
            },
          },
          {
            id: 'graticule-line',
            type: 'line',
            source: 'graticule',
            paint: {
              'line-color': '#8aa3ad',
              'line-width': 0.55,
              'line-opacity': 0.35,
              'line-dasharray': [3, 3],
            },
          },
          {
            id: 'land-fill',
            type: 'fill',
            source: 'land',
            paint: {
              'fill-color': '#efe6d2',
            },
          },
          {
            id: 'land-coastline',
            type: 'line',
            source: 'land',
            paint: {
              'line-color': '#bba88a',
              'line-width': 0.9,
            },
          },
          {
            id: 'rivers-line',
            type: 'line',
            source: 'rivers',
            paint: {
              'line-color': '#98b9c5',
              'line-width': ['interpolate', ['linear'], ['zoom'], 2, 0.5, 6, 1.4],
              'line-opacity': 0.75,
            },
          },
          {
            id: 'lakes-fill',
            type: 'fill',
            source: 'lakes',
            paint: {
              'fill-color': '#c7d8df',
              'fill-outline-color': '#a6bec8',
            },
          },
          {
            id: 'borders-fill',
            type: 'fill',
            source: 'borders',
            paint: {
              'fill-color': ['coalesce', ['get', 'color'], '#a89a84'],
              'fill-opacity': [
                'case',
                ['boolean', ['get', 'isChina'], false],
                0.68,
                0.46,
              ],
            },
          },
          {
            id: 'borders-outline',
            type: 'line',
            source: 'borders',
            paint: {
              'line-color': [
                'case',
                ['boolean', ['get', 'isChina'], false],
                '#6b2116',
                '#6c5842',
              ],
              'line-width': [
                'case',
                ['boolean', ['get', 'isChina'], false],
                1.6,
                0.85,
              ],
              'line-opacity': 0.85,
            },
          },
          {
            id: 'subdivisions-line',
            type: 'line',
            source: 'subdivisions',
            minzoom: 2.8,
            paint: {
              'line-color': '#7c2d12',
              'line-width': ['interpolate', ['linear'], ['zoom'], 3, 0.85, 6, 1.4],
              'line-dasharray': [4, 3],
              'line-opacity': 0.55,
            },
          },
          {
            id: 'waterways-casing',
            type: 'line',
            source: 'waterways',
            layout: { 'line-cap': 'round', 'line-join': 'round' },
            paint: {
              'line-color': '#faf6ec',
              'line-width': 4.8,
              'line-opacity': 0.6,
            },
          },
          {
            id: 'waterways-line',
            type: 'line',
            source: 'waterways',
            layout: { 'line-cap': 'round', 'line-join': 'round' },
            paint: {
              'line-color': ['coalesce', ['get', 'color'], '#c28b2c'],
              'line-width': 2.8,
              'line-opacity': 0.9,
            },
          },
          {
            id: 'routes-casing',
            type: 'line',
            source: 'routes',
            layout: {
              'line-cap': 'round',
              'line-join': 'round',
            },
            paint: {
              'line-color': '#faf6ec',
              'line-width': 4.5,
              'line-opacity': 0.75,
            },
          },
          {
            id: 'routes-line',
            type: 'line',
            source: 'routes',
            layout: {
              'line-cap': 'round',
              'line-join': 'round',
            },
            paint: {
              'line-color': ['coalesce', ['get', 'color'], '#b45309'],
              'line-width': 2.6,
              'line-dasharray': [2.5, 1.6],
            },
          },
          {
            id: 'figure-route-casing',
            type: 'line',
            source: 'figureRoute',
            layout: { 'line-cap': 'round', 'line-join': 'round' },
            paint: {
              'line-color': '#faf6ec',
              'line-width': 6,
              'line-opacity': 0.9,
            },
          },
          {
            id: 'figure-route-line',
            type: 'line',
            source: 'figureRoute',
            layout: { 'line-cap': 'round', 'line-join': 'round' },
            paint: {
              'line-color': ['coalesce', ['get', 'color'], '#b83b2a'],
              'line-width': 3.4,
            },
          },
        ],
      },
    });

    map.addControl(new maplibregl.NavigationControl({ showCompass: true }), 'bottom-left');

    const popup = new maplibregl.Popup({
      closeButton: false,
      closeOnClick: false,
      offset: 12,
    });
    hoverPopupRef.current = popup;

    map.on('load', () => {
      setMapReady(true);

      // Add zoom-aware natural geography labels (seas, mountains, deserts, rivers, historic regions)
      const createdGeo: { marker: maplibregl.Marker; minZoom: number; el: HTMLElement }[] = [];
      const currentZoom = map.getZoom();

      for (const g of GEO_LABELS) {
        const el = document.createElement('div');
        el.className = 'pointer-events-none select-none whitespace-nowrap transition-opacity duration-200';
        el.style.opacity = currentZoom >= g.minZoom ? '1' : '0';

        if (g.kind === 'sea') {
          el.className += ' font-serif-title italic';
          el.style.color = '#486c7c';
          el.style.fontSize = '11px';
          el.style.letterSpacing = '0.22em';
          el.style.textShadow = '0 1px 2px rgba(255,255,255,0.6)';
        } else if (g.kind === 'river') {
          el.className += ' font-serif-title italic';
          el.style.color = '#36687a';
          el.style.fontSize = '10px';
          el.style.letterSpacing = '0.12em';
          el.style.textShadow = '0 1px 2px rgba(250,246,236,0.9)';
        } else if (g.kind === 'mountain' || g.kind === 'desert') {
          el.className += ' font-serif-title';
          el.style.color = '#7a6348';
          el.style.fontSize = '10.5px';
          el.style.letterSpacing = '0.14em';
          el.style.textShadow = '0 1px 2px rgba(250,246,236,0.85)';
        } else {
          el.className += ' font-serif-title';
          el.style.color = '#6e573e';
          el.style.fontSize = '10.5px';
          el.style.letterSpacing = '0.18em';
          el.style.textShadow = '0 1px 2px rgba(250,246,236,0.85)';
        }

        el.textContent = g.nameZh;
        const marker = new maplibregl.Marker({ element: el, anchor: 'center' })
          .setLngLat(g.coords)
          .addTo(map);
        createdGeo.push({ marker, minZoom: g.minZoom, el });
      }
      geoMarkersRef.current = createdGeo;
    });

    map.on('zoom', () => {
      const z = map.getZoom();
      for (const item of geoMarkersRef.current) {
        item.el.style.opacity = z >= item.minZoom ? '1' : '0';
      }
      for (const item of placeMarkersRef.current) {
        item.el.style.opacity = z >= item.minZoom ? '1' : '0';
        item.el.style.pointerEvents = z >= item.minZoom ? 'auto' : 'none';
      }
    });

    // Hover & click interactions for polity borders
    map.on('mousemove', 'borders-fill', (e) => {
      const feat = e.features?.[0];
      if (!feat?.properties) return;
      map.getCanvas().style.cursor = 'pointer';
      const nameZh = String(feat.properties.nameZh || feat.properties.NAME || '');
      const rawName = String(feat.properties.NAME || '');
      if (!nameZh) return;
      const html = `
        <div style="font-family:'Songti SC',serif;">
          <div style="font-weight:700;font-size:13px;color:#2c241b;">${nameZh}</div>
          ${rawName && rawName !== nameZh ? `<div style="font-size:10px;color:#7c5c3b;font-family:sans-serif;">${rawName}</div>` : ''}
          <div style="font-size:10px;color:#9a2e20;margin-top:2px;font-family:sans-serif;">点击查看政权详情</div>
        </div>
      `;
      popup.setLngLat(e.lngLat).setHTML(html).addTo(map);
    });

    map.on('mouseleave', 'borders-fill', () => {
      map.getCanvas().style.cursor = '';
      popup.remove();
    });

    map.on('click', 'borders-fill', (e) => {
      const feat = e.features?.[0];
      if (!feat?.properties) return;
      const rawName = String(feat.properties.NAME || '');
      const resolved = resolvePolity(rawName, epochYearRef.current);
      const polityObj: Polity = resolved.polity ?? {
        id: `raw_${rawName.toLowerCase().replace(/\s+/g, '_')}`,
        matchNames: [rawName],
        nameZh: resolved.nameZh,
        nameEn: rawName,
        region: 'other',
        color: resolved.color,
        startYear: 0,
        endYear: 0,
        summary: `该历史政权（${rawName}）暂未收录详细中文百科词条，欢迎点击下方「纠错」按钮协助补充史料与简介。`,
      };
      onSelectPolityRef.current(polityObj, rawName, [e.lngLat.lng, e.lngLat.lat]);
    });

    // Hover tooltip for historical waterways (Yellow River courses & Sui-Tang Canal)
    map.on('mousemove', 'waterways-line', (e) => {
      const feat = e.features?.[0];
      if (!feat?.properties) return;
      map.getCanvas().style.cursor = 'pointer';
      const wName = String(feat.properties.nameZh || '');
      const wSum = String(feat.properties.summary || '');
      if (!wName) return;
      popup
        .setLngLat(e.lngLat)
        .setHTML(
          `<div style="font-family:'Songti SC',serif;max-width:240px;">
            <div style="font-weight:700;font-size:12px;color:#92400e;">${wName}</div>
            <div style="font-size:10.5px;color:#4a3a28;font-family:sans-serif;margin-top:3px;line-height:1.4;">${wSum}</div>
          </div>`
        )
        .addTo(map);
    });
    map.on('mouseleave', 'waterways-line', () => {
      map.getCanvas().style.cursor = '';
      popup.remove();
    });

    // Hover & click interaction for routes
    map.on('mousemove', 'routes-line', (e) => {
      const feat = e.features?.[0];
      if (!feat?.properties) return;
      map.getCanvas().style.cursor = 'pointer';
      const rName = String(feat.properties.nameZh || '');
      if (!rName) return;
      popup
        .setLngLat(e.lngLat)
        .setHTML(
          `<div style="font-family:'Songti SC',serif;">
            <div style="font-weight:700;font-size:12px;color:#7c2d12;">${rName}</div>
            <div style="font-size:10px;color:#7c5c3b;font-family:sans-serif;margin-top:2px;">点击查看路线详情</div>
          </div>`
        )
        .addTo(map);
    });
    map.on('mouseleave', 'routes-line', () => {
      map.getCanvas().style.cursor = '';
      popup.remove();
    });
    map.on('click', 'routes-line', (e) => {
      const feat = e.features?.[0];
      const routeId = feat?.properties?.id;
      const found = routesRef.current.find((r) => r.id === routeId);
      if (found) {
        onSelectRouteRef.current(found);
      }
    });

    mapRef.current = map;

    return () => {
      geoMarkersRef.current.forEach((g) => g.marker.remove());
      geoMarkersRef.current = [];
      placeMarkersRef.current.forEach((p) => p.marker.remove());
      placeMarkersRef.current = [];
      figureMarkersRef.current.forEach((f) => f.remove());
      figureMarkersRef.current = [];
      popup.remove();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // 2. Toggle 2D / 3D Globe projection
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    try {
      map.setProjection({ type: isGlobe ? 'globe' : 'mercator' });
    } catch {
      // Fallback gracefully if projection switch is unavailable
    }
  }, [isGlobe, mapReady]);

  // 2b. Live theme switch (parchment light vs dark black-gold museum)
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    const isDark = theme === 'dark';

    map.setPaintProperty('ocean-bg', 'background-color', isDark ? '#111922' : '#cddce2');
    map.setPaintProperty('land-fill', 'fill-color', isDark ? '#1e242c' : '#efe6d2');
    map.setPaintProperty('land-coastline', 'line-color', isDark ? '#4a4338' : '#bba88a');
    map.setPaintProperty('rivers-line', 'line-color', isDark ? '#2d4a5c' : '#98b9c5');
    map.setPaintProperty('lakes-fill', 'fill-color', isDark ? '#14202b' : '#c7d8df');
    map.setPaintProperty('graticule-line', 'line-color', isDark ? '#6b5e46' : '#8aa3ad');
    map.setPaintProperty('subdivisions-line', 'line-color', isDark ? '#e6c88a' : '#7c2d12');
    map.setPaintProperty('waterways-casing', 'line-color', isDark ? '#171c22' : '#faf6ec');
    map.setPaintProperty('routes-casing', 'line-color', isDark ? '#171c22' : '#faf6ec');
    map.setPaintProperty('borders-outline', 'line-color', [
      'case',
      ['boolean', ['get', 'isChina'], false],
      isDark ? '#f3c969' : '#6b2116',
      isDark ? '#8b7b63' : '#6c5842',
    ]);
  }, [theme, mapReady]);

  // 3. Load and enrich borders GeoJSON whenever epoch changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    let cancelled = false;

    async function loadBorders() {
      setLoadingBorders(true);
      try {
        let raw = borderCacheRef.current.get(epoch.borderFile);
        if (!raw) {
          const resp = await fetch(assetUrl(epoch.borderFile));
          raw = (await resp.json()) as GeoJSONCollection;
          borderCacheRef.current.set(epoch.borderFile, raw);
        }
        if (cancelled) return;

        // Deduplicate label candidates by nameZh (keep largest polygon per polity)
        const labelMap = new Map<
          string,
          { nameZh: string; coords: [number, number]; isChina: boolean; area: number }
        >();

        const enrichedFeatures = raw.features.map((ft) => {
          const rawName = String(ft.properties?.NAME || '');
          const resolved = resolvePolity(rawName, epoch.year);
          if (resolved.nameZh && (resolved.isChina || resolved.polity)) {
            const centerInfo = computeLabelCenter(ft.geometry);
            if (centerInfo && centerInfo.area > 3) {
              const existing = labelMap.get(resolved.nameZh);
              if (!existing || centerInfo.area > existing.area) {
                labelMap.set(resolved.nameZh, {
                  nameZh: resolved.nameZh.replace(/（.*）/, ''),
                  coords: centerInfo.coords,
                  isChina: resolved.isChina,
                  area: centerInfo.area,
                });
              }
            }
          }
          return {
            ...ft,
            properties: {
              ...ft.properties,
              nameZh: resolved.nameZh,
              color: resolved.color,
              isChina: resolved.isChina,
              polityId: resolved.polity?.id ?? '',
            },
          };
        });

        const source = mapRef.current?.getSource('borders') as maplibregl.GeoJSONSource | undefined;
        if (source) {
          source.setData({
            type: 'FeatureCollection',
            features: enrichedFeatures,
          } as unknown as GeoJSON.FeatureCollection);
        }

        setCurrentLabels(Array.from(labelMap.values()));
      } catch (err) {
        console.error('Failed to load historical borders:', err);
      } finally {
        if (!cancelled) setLoadingBorders(false);
      }
    }

    loadBorders();
    return () => {
      cancelled = true;
    };
  }, [epoch.borderFile, mapReady]);

  // 4. Update routes GeoJSON layer
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    const source = map.getSource('routes') as maplibregl.GeoJSONSource | undefined;
    if (!source) return;

    const features = routes.map((rt) => ({
      type: 'Feature' as const,
      properties: {
        id: rt.id,
        nameZh: rt.nameZh,
        color: rt.color,
      },
      geometry: {
        type: 'MultiLineString' as const,
        coordinates: rt.coordinates,
      },
    }));

    source.setData({
      type: 'FeatureCollection',
      features,
    });
  }, [routes, mapReady]);

  // 4b. Update historical waterways (Yellow River courses & Sui-Tang Grand Canal)
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    const source = map.getSource('waterways') as maplibregl.GeoJSONSource | undefined;
    if (!source) return;

    source.setData({
      type: 'FeatureCollection',
      features: waterways.map((w) => ({
        type: 'Feature' as const,
        properties: {
          id: w.id,
          nameZh: w.nameZh,
          summary: w.summary,
          color: w.color,
        },
        geometry: {
          type: 'MultiLineString' as const,
          coordinates: w.coordinates,
        },
      })),
    });
  }, [waterways, mapReady]);

  // 4c. Update dynasty internal subdivisions
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    const source = map.getSource('subdivisions') as maplibregl.GeoJSONSource | undefined;
    if (!source) return;

    source.setData({
      type: 'FeatureCollection',
      features: subdivisions.map((s) => ({
        type: 'Feature' as const,
        properties: { id: s.id, name: s.name },
        geometry: {
          type: 'LineString' as const,
          coordinates: s.coordinates,
        },
      })),
    });
  }, [subdivisions, mapReady]);

  // 4d. Update active historical figure journey line & numbered markers
  useEffect(() => {
    const map = mapRef.current;
    figureMarkersRef.current.forEach((m) => m.remove());
    figureMarkersRef.current = [];
    if (!map || !mapReady) return;

    const source = map.getSource('figureRoute') as maplibregl.GeoJSONSource | undefined;
    if (!activeFigure) {
      source?.setData({ type: 'FeatureCollection', features: [] });
      return;
    }

    source?.setData({
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: { color: activeFigure.color },
          geometry: {
            type: 'LineString',
            coordinates: activeFigure.stops.map((s) => s.coords),
          },
        },
      ],
    });

    const created: maplibregl.Marker[] = [];
    activeFigure.stops.forEach((stop, idx) => {
      const isCurrent = idx === figureStopIndex;
      const outer = document.createElement('div');
      outer.className = isCurrent ? 'z-30' : 'z-20 hover:z-30';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className =
        'flex items-center gap-1 rounded-full px-2 py-0.5 shadow-lg transition-transform duration-150 hover:scale-110 focus:outline-none';
      btn.style.backgroundColor = isCurrent ? activeFigure.color : '#faf6ec';
      btn.style.border = `2px solid ${activeFigure.color}`;
      btn.style.color = isCurrent ? '#ffffff' : '#2c241b';
      btn.style.cursor = 'pointer';

      const num = document.createElement('span');
      num.className = 'flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold';
      num.style.backgroundColor = isCurrent ? 'rgba(255,255,255,0.22)' : activeFigure.color;
      num.style.color = '#ffffff';
      num.textContent = String(idx + 1);

      const lbl = document.createElement('span');
      lbl.className = 'whitespace-nowrap font-serif-title text-[11px] font-bold';
      lbl.textContent = stop.placeZh;

      btn.appendChild(num);
      btn.appendChild(lbl);
      outer.appendChild(btn);

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        onSelectFigureStop(idx);
      });

      const marker = new maplibregl.Marker({ element: outer, anchor: 'center' })
        .setLngLat(stop.coords)
        .addTo(map);
      created.push(marker);
    });
    figureMarkersRef.current = created;

    return () => {
      created.forEach((m) => m.remove());
    };
  }, [activeFigure, figureStopIndex, mapReady, onSelectFigureStop]);

  // 5. Update layer visibility
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    const borderVis = layers.borders ? 'visible' : 'none';
    const routeVis = layers.routes ? 'visible' : 'none';
    const waterVis = layers.waterways ? 'visible' : 'none';
    const subVis = layers.subdivisions ? 'visible' : 'none';

    if (map.getLayer('borders-fill')) map.setLayoutProperty('borders-fill', 'visibility', borderVis);
    if (map.getLayer('borders-outline'))
      map.setLayoutProperty('borders-outline', 'visibility', borderVis);
    if (map.getLayer('routes-casing')) map.setLayoutProperty('routes-casing', 'visibility', routeVis);
    if (map.getLayer('routes-line')) map.setLayoutProperty('routes-line', 'visibility', routeVis);
    if (map.getLayer('waterways-casing'))
      map.setLayoutProperty('waterways-casing', 'visibility', waterVis);
    if (map.getLayer('waterways-line'))
      map.setLayoutProperty('waterways-line', 'visibility', waterVis);
    if (map.getLayer('subdivisions-line'))
      map.setLayoutProperty('subdivisions-line', 'visibility', subVis);
  }, [layers.borders, layers.routes, layers.waterways, layers.subdivisions, mapReady]);

  // 6. Render crisp Chinese polity labels via lightweight DOM markers
  useEffect(() => {
    const map = mapRef.current;
    labelMarkersRef.current.forEach((m) => m.remove());
    labelMarkersRef.current = [];
    if (!map || !mapReady || !layers.labels || !layers.borders) return;

    const created: maplibregl.Marker[] = [];
    for (const lbl of currentLabels) {
      const el = document.createElement('div');
      el.className = 'pointer-events-none select-none whitespace-nowrap font-serif-title';
      el.style.textShadow =
        '0 1px 3px rgba(250,246,236,0.95), 0 0 8px rgba(250,246,236,0.9)';
      el.style.letterSpacing = lbl.isChina ? '0.18em' : '0.06em';
      el.style.fontWeight = lbl.isChina ? '700' : '600';
      el.style.fontSize = lbl.isChina ? '14px' : '11px';
      el.style.color = lbl.isChina ? '#4a140d' : '#3d3125';
      el.textContent = lbl.nameZh;

      const marker = new maplibregl.Marker({ element: el, anchor: 'center' })
        .setLngLat(lbl.coords)
        .addTo(map);
      created.push(marker);
    }
    labelMarkersRef.current = created;

    return () => {
      created.forEach((m) => m.remove());
    };
  }, [currentLabels, layers.labels, layers.borders, mapReady]);

  // 6b. Render dynasty internal administrative regions (州/道/路/行省) & ancient cities (古名城)
  useEffect(() => {
    const map = mapRef.current;
    placeMarkersRef.current.forEach((p) => p.marker.remove());
    placeMarkersRef.current = [];
    if (!map || !mapReady || !layers.places) return;

    const currentZoom = map.getZoom();
    const created: { marker: maplibregl.Marker; minZoom: number; el: HTMLElement }[] = [];

    // Dynasty internal administrative regions (e.g. 关内道, 剑南道, 江浙行省)
    for (const reg of adminRegions) {
      const el = document.createElement('div');
      el.className = 'pointer-events-none select-none whitespace-nowrap font-serif-title transition-opacity duration-200';
      el.style.opacity = currentZoom >= reg.minZoom ? '1' : '0';
      el.style.color = 'rgba(104, 42, 24, 0.72)';
      el.style.fontSize = '12px';
      el.style.fontWeight = '600';
      el.style.letterSpacing = '0.26em';
      el.style.textShadow = '0 1px 2px rgba(250,246,236,0.9)';
      el.textContent = reg.nameZh;

      const marker = new maplibregl.Marker({ element: el, anchor: 'center' })
        .setLngLat(reg.coords)
        .addTo(map);
      created.push({ marker, minZoom: reg.minZoom, el });
    }

    // Ancient cities with modern-name tooltip on hover
    for (const city of ancientCities) {
      const minZoom = city.tier === 1 ? 3.1 : 4.1;
      const outer = document.createElement('div');
      outer.className = 'transition-opacity duration-200 hover:z-20';
      outer.style.opacity = currentZoom >= minZoom ? '1' : '0';
      outer.style.pointerEvents = currentZoom >= minZoom ? 'auto' : 'none';

      const inner = document.createElement('div');
      inner.className = 'group relative flex items-center gap-1 select-none';
      inner.style.cursor = 'default';

      const dot = document.createElement('span');
      dot.className = 'block rounded-full border border-[#5c3b22] bg-[#faf6ec]';
      dot.style.width = city.tier === 1 ? '6px' : '5px';
      dot.style.height = city.tier === 1 ? '6px' : '5px';

      const nameEl = document.createElement('span');
      nameEl.className = 'whitespace-nowrap font-serif-title text-[10.5px] font-medium text-[#3b2a1a]';
      nameEl.style.textShadow =
        '0 1px 2px rgba(250,246,236,0.95), 0 0 4px rgba(250,246,236,0.95)';
      nameEl.textContent = city.nameZh;

      const tip = document.createElement('span');
      tip.className =
        'pointer-events-none absolute bottom-full left-1/2 mb-1 hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-[#8b6c48]/30 bg-[#faf6ec]/96 px-2 py-0.5 font-sans-ui text-[10px] text-[#4a3a28] shadow-md group-hover:block';
      tip.textContent = `${city.nameZh} · 今${city.modernName}`;

      inner.appendChild(dot);
      inner.appendChild(nameEl);
      inner.appendChild(tip);
      outer.appendChild(inner);

      const marker = new maplibregl.Marker({ element: outer, anchor: 'left' })
        .setLngLat(city.coords)
        .addTo(map);
      created.push({ marker, minZoom, el: outer });
    }

    placeMarkersRef.current = created;

    return () => {
      created.forEach((p) => p.marker.remove());
    };
  }, [adminRegions, ancientCities, layers.places, mapReady]);

  // 7. Render interactive event & capital markers
  useEffect(() => {
    const map = mapRef.current;
    eventMarkersRef.current.forEach((m) => m.remove());
    eventMarkersRef.current = [];
    if (!map || !mapReady) return;

    const visibleEvents = events.filter((ev) => layers[ev.category]);
    const created: maplibregl.Marker[] = [];

    for (const ev of visibleEvents) {
      const style = EVENT_STYLE[ev.category];
      const isSelected = selected?.type === 'event' && selected.event.id === ev.id;

      const outer = document.createElement('div');
      outer.className = 'hover:z-30';

      const wrapper = document.createElement('button');
      wrapper.type = 'button';
      wrapper.className =
        'group relative flex items-center gap-1 rounded-full px-1.5 py-0.5 shadow-md transition-transform duration-150 hover:scale-110 focus:outline-none';
      wrapper.style.backgroundColor = isSelected ? '#2c241b' : 'rgba(250,246,236,0.95)';
      wrapper.style.border = `1.5px solid ${isSelected ? '#f59e0b' : style.bg}`;
      wrapper.style.cursor = 'pointer';

      const iconDot = document.createElement('span');
      iconDot.className = 'flex h-4 w-4 items-center justify-center rounded-full text-[10px]';
      iconDot.style.backgroundColor = style.bg;
      iconDot.textContent = style.emoji;

      const textSpan = document.createElement('span');
      textSpan.className = 'pr-1 font-sans-ui text-[11px] font-semibold whitespace-nowrap';
      textSpan.style.color = isSelected ? '#faf6ec' : '#2c241b';
      textSpan.textContent = ev.nameZh.replace(/（.*）/, '');

      wrapper.appendChild(iconDot);
      wrapper.appendChild(textSpan);
      outer.appendChild(wrapper);

      wrapper.addEventListener('click', (e) => {
        e.stopPropagation();
        onSelectEvent(ev);
      });

      const marker = new maplibregl.Marker({ element: outer, anchor: 'center' })
        .setLngLat(ev.coords)
        .addTo(map);
      created.push(marker);
    }

    eventMarkersRef.current = created;

    return () => {
      created.forEach((m) => m.remove());
    };
  }, [events, layers, selected, mapReady, onSelectEvent]);

  // 8. Smooth camera flyTo
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady || !flyTarget) return;
    map.flyTo({
      center: flyTarget.coords,
      zoom: flyTarget.zoom ?? 4.5,
      duration: 1100,
      essential: true,
    });
  }, [flyTarget, mapReady]);

  return (
    <div className="relative h-full w-full">
      <div ref={containerRef} className="h-full w-full" />
      {/* Subtle antique map vignette frame */}
      <div
        className="pointer-events-none fixed inset-0 z-[5]"
        style={{
          boxShadow: 'inset 0 0 85px rgba(74, 54, 32, 0.16)',
        }}
      />
      {loadingBorders && (
        <div className="pointer-events-none fixed left-1/2 top-5 z-20 -translate-x-1/2 rounded-full border border-[#8b6c48]/30 bg-[#faf6ec]/92 px-3.5 py-1 font-sans-ui text-xs text-[#5c4832] shadow-md backdrop-blur-md">
          正在加载 {epoch.dynastyShort} 疆域图...
        </div>
      )}
    </div>
  );
}
