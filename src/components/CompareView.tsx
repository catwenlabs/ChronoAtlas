import { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import { Columns2, X } from 'lucide-react';
import { Epoch, ThemeMode } from '../types/history';
import { resolvePolity } from '../data/polities';
import { assetUrl } from '../utils/assetUrl';

interface CompareViewProps {
  epochs: Epoch[];
  initialLeftIndex: number;
  initialRightIndex: number;
  theme: ThemeMode;
  onClose: () => void;
}

function buildCompareStyle(theme: ThemeMode): maplibregl.StyleSpecification {
  const isDark = theme === 'dark';
  return {
    version: 8,
    sources: {
      land: { type: 'geojson', data: assetUrl('/data/ne_50m_land.geojson') },
      rivers: { type: 'geojson', data: assetUrl('/data/ne_50m_rivers.geojson') },
      borders: { type: 'geojson', data: { type: 'FeatureCollection', features: [] } },
    },
    layers: [
      {
        id: 'bg',
        type: 'background',
        paint: { 'background-color': isDark ? '#131b24' : '#cddce2' },
      },
      {
        id: 'land',
        type: 'fill',
        source: 'land',
        paint: { 'fill-color': isDark ? '#212730' : '#efe6d2' },
      },
      {
        id: 'coast',
        type: 'line',
        source: 'land',
        paint: { 'line-color': isDark ? '#4a4338' : '#bba88a', 'line-width': 0.8 },
      },
      {
        id: 'rivers',
        type: 'line',
        source: 'rivers',
        paint: { 'line-color': isDark ? '#2f4c5e' : '#98b9c5', 'line-width': 0.7 },
      },
      {
        id: 'borders-fill',
        type: 'fill',
        source: 'borders',
        paint: {
          'fill-color': ['coalesce', ['get', 'color'], '#a89a84'],
          'fill-opacity': ['case', ['boolean', ['get', 'isChina'], false], 0.72, 0.45],
        },
      },
      {
        id: 'borders-outline',
        type: 'line',
        source: 'borders',
        paint: {
          'line-color': isDark ? '#e6c88a' : '#5c3c28',
          'line-width': ['case', ['boolean', ['get', 'isChina'], false], 1.5, 0.8],
        },
      },
    ],
  };
}

async function fetchEnrichedBorders(url: string, epochYear: number) {
  const resp = await fetch(assetUrl(url));
  const raw = await resp.json();
  return {
    type: 'FeatureCollection' as const,
    features: (raw.features || []).map(
      (ft: { type: 'Feature'; properties?: Record<string, unknown>; geometry: unknown }) => {
        const rawName = String(ft.properties?.NAME || '');
        const resolved = resolvePolity(rawName, epochYear);
        return {
          ...ft,
          properties: {
            ...ft.properties,
            nameZh: resolved.nameZh,
            color: resolved.color,
            isChina: resolved.isChina,
          },
        };
      }
    ),
  };
}

export function CompareView({
  epochs,
  initialLeftIndex,
  initialRightIndex,
  theme,
  onClose,
}: CompareViewProps) {
  const [leftIdx, setLeftIdx] = useState(initialLeftIndex);
  const [rightIdx, setRightIdx] = useState(initialRightIndex);

  const leftRef = useRef<HTMLDivElement | null>(null);
  const rightRef = useRef<HTMLDivElement | null>(null);
  const leftMapRef = useRef<maplibregl.Map | null>(null);
  const rightMapRef = useRef<maplibregl.Map | null>(null);
  const [ready, setReady] = useState(false);

  const isDark = theme === 'dark';

  useEffect(() => {
    if (!leftRef.current || !rightRef.current) return;

    const mLeft = new maplibregl.Map({
      container: leftRef.current,
      center: [104.5, 34.5],
      zoom: 3.1,
      attributionControl: false,
      style: buildCompareStyle(theme),
    });

    const mRight = new maplibregl.Map({
      container: rightRef.current,
      center: [104.5, 34.5],
      zoom: 3.1,
      attributionControl: false,
      style: buildCompareStyle(theme),
    });

    let syncing = false;
    const sync = (src: maplibregl.Map, dst: maplibregl.Map) => {
      if (syncing) return;
      syncing = true;
      dst.jumpTo({
        center: src.getCenter(),
        zoom: src.getZoom(),
        bearing: src.getBearing(),
        pitch: src.getPitch(),
      });
      syncing = false;
    };

    mLeft.on('move', () => sync(mLeft, mRight));
    mRight.on('move', () => sync(mRight, mLeft));

    let loaded = 0;
    const onLoad = () => {
      loaded += 1;
      if (loaded === 2) setReady(true);
    };
    mLeft.on('load', onLoad);
    mRight.on('load', onLoad);

    leftMapRef.current = mLeft;
    rightMapRef.current = mRight;

    return () => {
      setReady(false);
      mLeft.remove();
      mRight.remove();
      leftMapRef.current = null;
      rightMapRef.current = null;
    };
  }, [theme]);

  useEffect(() => {
    if (!ready || !leftMapRef.current) return;
    let cancelled = false;
    fetchEnrichedBorders(epochs[leftIdx].borderFile, epochs[leftIdx].year).then((data) => {
      if (cancelled) return;
      const src = leftMapRef.current?.getSource('borders') as maplibregl.GeoJSONSource | undefined;
      src?.setData(data as unknown as GeoJSON.FeatureCollection);
    });
    return () => {
      cancelled = true;
    };
  }, [leftIdx, ready, epochs]);

  useEffect(() => {
    if (!ready || !rightMapRef.current) return;
    let cancelled = false;
    fetchEnrichedBorders(epochs[rightIdx].borderFile, epochs[rightIdx].year).then((data) => {
      if (cancelled) return;
      const src = rightMapRef.current?.getSource('borders') as maplibregl.GeoJSONSource | undefined;
      src?.setData(data as unknown as GeoJSON.FeatureCollection);
    });
    return () => {
      cancelled = true;
    };
  }, [rightIdx, ready, epochs]);

  const leftEpoch = epochs[leftIdx];
  const rightEpoch = epochs[rightIdx];

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-[#131b24] font-sans-ui">
      {/* Top control bar */}
      <header
        className={`flex flex-wrap items-center justify-between gap-3 border-b px-4 py-2.5 ${
          isDark
            ? 'border-[#d4a853]/25 bg-[#171c22] text-[#efe6d2]'
            : 'border-[#8b6c48]/30 bg-[#faf6ec] text-[#2c241b]'
        }`}
      >
        <div className="flex items-center gap-2">
          <Columns2 className="h-4 w-4 text-[#b83b2a]" />
          <span className="font-serif-title text-sm font-bold">双年代疆域同步对比</span>
          <span className="hidden text-xs opacity-65 sm:inline">
            （拖动或缩放任意一侧，另一侧自动同步）
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="flex items-center gap-1 rounded-lg bg-[#b83b2a] px-3 py-1.5 text-xs font-medium text-white transition hover:bg-[#9a2e20]"
        >
          <X className="h-3.5 w-3.5" />
          <span>退出对比</span>
        </button>
      </header>

      {/* Dual synchronized maps */}
      <div className="relative grid flex-1 grid-cols-1 divide-y divide-[#b83b2a]/40 md:grid-cols-2 md:divide-x md:divide-y-0">
        {/* Left Map */}
        <div className="relative h-full w-full">
          <div ref={leftRef} className="h-full w-full" />
          <div
            className={`absolute left-3 top-3 z-10 flex items-center gap-2 rounded-xl border px-3 py-1.5 shadow-md backdrop-blur-md ${
              isDark
                ? 'border-[#d4a853]/30 bg-[#171c22]/90 text-[#efe6d2]'
                : 'border-[#8b6c48]/30 bg-[#faf6ec]/92 text-[#2c241b]'
            }`}
          >
            <span className="rounded bg-[#b83b2a] px-1.5 py-0.5 text-[10px] font-bold text-white">
              对照 A
            </span>
            <select
              value={leftIdx}
              onChange={(e) => setLeftIdx(Number(e.target.value))}
              className="bg-transparent font-serif-title text-xs font-bold focus:outline-none"
            >
              {epochs.map((ep, i) => (
                <option key={ep.year} value={i} className="text-[#2c241b]">
                  {ep.dynastyShort} · {ep.label}
                </option>
              ))}
            </select>
          </div>
          <div
            className={`pointer-events-none absolute bottom-3 left-3 right-3 hidden rounded-xl border px-3 py-2 text-xs backdrop-blur-md sm:block ${
              isDark
                ? 'border-[#d4a853]/20 bg-[#171c22]/85 text-[#d7cbb5]'
                : 'border-[#8b6c48]/25 bg-[#faf6ec]/88 text-[#4a3a28]'
            }`}
          >
            <span className="font-semibold text-[#b83b2a]">{leftEpoch.dynastyShort}：</span>
            {leftEpoch.chinaSummary}
          </div>
        </div>

        {/* Right Map */}
        <div className="relative h-full w-full">
          <div ref={rightRef} className="h-full w-full" />
          <div
            className={`absolute left-3 top-3 z-10 flex items-center gap-2 rounded-xl border px-3 py-1.5 shadow-md backdrop-blur-md ${
              isDark
                ? 'border-[#d4a853]/30 bg-[#171c22]/90 text-[#efe6d2]'
                : 'border-[#8b6c48]/30 bg-[#faf6ec]/92 text-[#2c241b]'
            }`}
          >
            <span className="rounded bg-[#0f766e] px-1.5 py-0.5 text-[10px] font-bold text-white">
              对照 B
            </span>
            <select
              value={rightIdx}
              onChange={(e) => setRightIdx(Number(e.target.value))}
              className="bg-transparent font-serif-title text-xs font-bold focus:outline-none"
            >
              {epochs.map((ep, i) => (
                <option key={ep.year} value={i} className="text-[#2c241b]">
                  {ep.dynastyShort} · {ep.label}
                </option>
              ))}
            </select>
          </div>
          <div
            className={`pointer-events-none absolute bottom-3 left-3 right-3 hidden rounded-xl border px-3 py-2 text-xs backdrop-blur-md sm:block ${
              isDark
                ? 'border-[#d4a853]/20 bg-[#171c22]/85 text-[#d7cbb5]'
                : 'border-[#8b6c48]/25 bg-[#faf6ec]/88 text-[#4a3a28]'
            }`}
          >
            <span className="font-semibold text-[#0f766e]">{rightEpoch.dynastyShort}：</span>
            {rightEpoch.chinaSummary}
          </div>
        </div>
      </div>
    </div>
  );
}
