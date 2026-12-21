import { useCallback, useEffect, useMemo, useState } from 'react';
import { EPOCHS } from './data/epochs';
import { POLITIES } from './data/polities';
import { HISTORICAL_EVENTS } from './data/events';
import { HISTORICAL_ROUTES } from './data/routes';
import { HISTORICAL_ADMIN_REGIONS, HISTORICAL_CITIES } from './data/places';
import { HISTORICAL_WATERWAYS } from './data/historicalRivers';
import { DYNASTY_SUBDIVISIONS } from './data/subdivisions';
import { HISTORICAL_FIGURES, HistoricalFigure } from './data/figures';
import {
  HistoricalEvent,
  HistoricalRoute,
  LayerVisibility,
  Polity,
  SelectedItem,
  ThemeMode,
} from './types/history';
import { HistoryMap } from './components/HistoryMap';
import { TimelineBar } from './components/TimelineBar';
import { LayerControl } from './components/LayerControl';
import { SearchBar } from './components/SearchBar';
import { DetailDrawer } from './components/DetailDrawer';
import { FeedbackModal } from './components/FeedbackModal';
import { DisclaimerModal } from './components/DisclaimerModal';
import { FigureJourneyPanel } from './components/FigureJourneyPanel';
import { CompareView } from './components/CompareView';

const INITIAL_LAYERS: LayerVisibility = {
  borders: true,
  labels: true,
  places: true,
  subdivisions: true,
  waterways: true,
  routes: true,
  capital: true,
  war: true,
  politics: true,
  culture: true,
  exploration: true,
};

function findBestEpochIndex(startYear: number, endYear: number): number {
  const mid = (startYear + endYear) / 2;
  let bestIdx = 0;
  let bestDist = Infinity;
  EPOCHS.forEach((ep, idx) => {
    const [rStart, rEnd] = ep.range;
    if (startYear <= rEnd && endYear >= rStart) {
      const dist = Math.abs(ep.year - mid);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    }
  });
  if (bestDist < Infinity) return bestIdx;
  EPOCHS.forEach((ep, idx) => {
    const dist = Math.abs(ep.year - startYear);
    if (dist < bestDist) {
      bestDist = dist;
      bestIdx = idx;
    }
  });
  return bestIdx;
}

function readInitialUrlState(): {
  epochIndex: number;
  selected: SelectedItem | null;
  initialFly: { coords: [number, number]; zoom?: number; seq: number } | null;
} {
  const params = new URLSearchParams(window.location.search);
  const yearParam = params.get('year');
  const polityId = params.get('polity');
  const eventId = params.get('event');
  const routeId = params.get('route');

  let epochIndex = 5; // Default: 公元元年（西汉盛世）
  if (yearParam !== null && !Number.isNaN(Number(yearParam))) {
    const yr = Number(yearParam);
    const exactIdx = EPOCHS.findIndex((e) => e.year === yr);
    epochIndex = exactIdx >= 0 ? exactIdx : findBestEpochIndex(yr, yr);
  }

  if (eventId) {
    const ev = HISTORICAL_EVENTS.find((e) => e.id === eventId);
    if (ev) {
      return {
        epochIndex: yearParam !== null ? epochIndex : findBestEpochIndex(ev.startYear, ev.endYear),
        selected: { type: 'event', event: ev },
        initialFly: { coords: ev.coords, zoom: 5.2, seq: 1 },
      };
    }
  }
  if (polityId) {
    const p = POLITIES.find((x) => x.id === polityId);
    if (p) {
      return {
        epochIndex: yearParam !== null ? epochIndex : findBestEpochIndex(p.startYear, p.endYear),
        selected: { type: 'polity', polity: p },
        initialFly: p.capital ? { coords: p.capital.coords, zoom: 4.2, seq: 1 } : null,
      };
    }
  }
  if (routeId) {
    const r = HISTORICAL_ROUTES.find((x) => x.id === routeId);
    if (r) {
      const mid = r.waypoints?.[Math.floor(r.waypoints.length / 2)]?.coords;
      return {
        epochIndex: yearParam !== null ? epochIndex : findBestEpochIndex(r.startYear, r.endYear),
        selected: { type: 'route', route: r },
        initialFly: mid ? { coords: mid, zoom: 3.6, seq: 1 } : null,
      };
    }
  }

  return { epochIndex, selected: null, initialFly: null };
}

export default function App() {
  const initial = useMemo(() => readInitialUrlState(), []);

  const [epochIndex, setEpochIndex] = useState(initial.epochIndex);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playSpeed, setPlaySpeed] = useState(1);
  const [isGlobe, setIsGlobe] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>('parchment');
  const [compareOpen, setCompareOpen] = useState(false);
  const [figurePanelOpen, setFigurePanelOpen] = useState(false);
  const [activeFigure, setActiveFigure] = useState<HistoricalFigure | null>(null);
  const [figureStopIndex, setFigureStopIndex] = useState(0);
  const [isWalkingFigure, setIsWalkingFigure] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const [layers, setLayers] = useState<LayerVisibility>(INITIAL_LAYERS);
  const [selected, setSelected] = useState<SelectedItem | null>(initial.selected);
  const [flyTarget, setFlyTarget] = useState<{
    coords: [number, number];
    zoom?: number;
    seq: number;
  } | null>(initial.initialFly);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [disclaimerOpen, setDisclaimerOpen] = useState(false);
  const showIcpFiling =
    typeof window !== 'undefined' && window.location.hostname.endsWith('nasa.org.cn');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const currentEpoch = EPOCHS[epochIndex];

  // Sync URL query params for direct sharing (?year=800&event=...)
  useEffect(() => {
    const params = new URLSearchParams();
    params.set('year', String(currentEpoch.year));
    if (selected?.type === 'polity' && !selected.polity.id.startsWith('raw_')) {
      params.set('polity', selected.polity.id);
    } else if (selected?.type === 'event') {
      params.set('event', selected.event.id);
    } else if (selected?.type === 'route') {
      params.set('route', selected.route.id);
    }
    const nextUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState(null, '', nextUrl);
  }, [currentEpoch.year, selected]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 2400);
  }, []);

  const handleShare = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('已复制当前历史视角分享链接');
    } catch {
      showToast('复制失败，请直接复制浏览器地址栏');
    }
  }, [showToast]);

  const epochEvents = useMemo(() => {
    const [rStart, rEnd] = currentEpoch.range;
    return HISTORICAL_EVENTS.filter(
      (ev) => ev.startYear <= rEnd && ev.endYear >= rStart
    ).sort((a, b) => Number(Boolean(b.isChinaFocus)) - Number(Boolean(a.isChinaFocus)));
  }, [currentEpoch]);

  const epochRoutes = useMemo(() => {
    const [rStart, rEnd] = currentEpoch.range;
    return HISTORICAL_ROUTES.filter((rt) => rt.startYear <= rEnd && rt.endYear >= rStart);
  }, [currentEpoch]);

  // Filter dynasty administrative regions & ancient cities by exact epoch year
  const epochAdminRegions = useMemo(
    () =>
      HISTORICAL_ADMIN_REGIONS.filter(
        (r) => currentEpoch.year >= r.startYear && currentEpoch.year <= r.endYear
      ),
    [currentEpoch.year]
  );

  const epochAncientCities = useMemo(
    () =>
      HISTORICAL_CITIES.filter(
        (c) => currentEpoch.year >= c.startYear && currentEpoch.year <= c.endYear
      ),
    [currentEpoch.year]
  );

  const epochWaterways = useMemo(
    () =>
      HISTORICAL_WATERWAYS.filter(
        (w) => currentEpoch.year >= w.startYear && currentEpoch.year <= w.endYear
      ),
    [currentEpoch.year]
  );

  const epochSubdivisions = useMemo(
    () =>
      DYNASTY_SUBDIVISIONS.filter(
        (s) => currentEpoch.year >= s.startYear && currentEpoch.year <= s.endYear
      ),
    [currentEpoch.year]
  );

  // Auto-walk timer for historical figure journey
  useEffect(() => {
    if (!isWalkingFigure || !activeFigure) return;
    const timer = window.setInterval(() => {
      setFigureStopIndex((prev) => {
        if (prev >= activeFigure.stops.length - 1) {
          setIsWalkingFigure(false);
          return prev;
        }
        const next = prev + 1;
        setFlyTarget((f) => ({
          coords: activeFigure.stops[next].coords,
          zoom: 5.0,
          seq: (f?.seq ?? 0) + 1,
        }));
        return next;
      });
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isWalkingFigure, activeFigure]);

  useEffect(() => {
    if (!isPlaying) return;
    const intervalMs = Math.round(2800 / playSpeed);
    const timer = window.setInterval(() => {
      setEpochIndex((prev) => {
        if (prev >= EPOCHS.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, playSpeed]);

  const handleFlyTo = useCallback((coords: [number, number], zoom = 4.6) => {
    setFlyTarget((prev) => ({ coords, zoom, seq: (prev?.seq ?? 0) + 1 }));
  }, []);

  const handleToggleLayer = useCallback((key: keyof LayerVisibility) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const handleSelectPolity = useCallback(
    (polity: Polity, rawName?: string, coords?: [number, number]) => {
      setSelected({ type: 'polity', polity, rawName, coords });
      setDrawerOpen(true);
      if (polity.capital && !coords) {
        handleFlyTo(polity.capital.coords, 4.2);
      }
    },
    [handleFlyTo]
  );

  const handleSelectEvent = useCallback(
    (event: HistoricalEvent) => {
      setSelected({ type: 'event', event });
      setDrawerOpen(true);
      handleFlyTo(event.coords, 5.2);
    },
    [handleFlyTo]
  );

  const handleSelectRoute = useCallback(
    (route: HistoricalRoute) => {
      setSelected({ type: 'route', route });
      setDrawerOpen(true);
      const midPoint = route.waypoints?.[Math.floor(route.waypoints.length / 2)]?.coords;
      if (midPoint) {
        handleFlyTo(midPoint, 3.6);
      }
    },
    [handleFlyTo]
  );

  const handleSearchPolity = useCallback(
    (polity: Polity) => {
      setIsPlaying(false);
      setEpochIndex(findBestEpochIndex(polity.startYear, polity.endYear));
      setSelected({ type: 'polity', polity });
      setDrawerOpen(true);
      if (polity.capital) handleFlyTo(polity.capital.coords, 4.2);
    },
    [handleFlyTo]
  );

  const handleSearchEvent = useCallback(
    (event: HistoricalEvent) => {
      setIsPlaying(false);
      setEpochIndex(findBestEpochIndex(event.startYear, event.endYear));
      setSelected({ type: 'event', event });
      setDrawerOpen(true);
      handleFlyTo(event.coords, 5.4);
    },
    [handleFlyTo]
  );

  const handleSearchRoute = useCallback(
    (route: HistoricalRoute) => {
      setIsPlaying(false);
      setEpochIndex(findBestEpochIndex(route.startYear, route.endYear));
      setSelected({ type: 'route', route });
      setDrawerOpen(true);
      const mid = route.waypoints?.[Math.floor(route.waypoints.length / 2)]?.coords;
      if (mid) handleFlyTo(mid, 3.5);
    },
    [handleFlyTo]
  );

  const handleSelectFigure = useCallback(
    (fig: HistoricalFigure) => {
      setIsPlaying(false);
      setIsWalkingFigure(false);
      setActiveFigure(fig);
      setFigureStopIndex(0);
      const targetEpochIdx = EPOCHS.findIndex((e) => e.year === fig.epochYear);
      if (targetEpochIdx >= 0) setEpochIndex(targetEpochIdx);
      if (fig.stops[0]) {
        handleFlyTo(fig.stops[0].coords, 4.8);
      }
    },
    [handleFlyTo]
  );

  const handleSelectFigureStop = useCallback(
    (idx: number) => {
      setIsWalkingFigure(false);
      setFigureStopIndex(idx);
      if (activeFigure?.stops[idx]) {
        handleFlyTo(activeFigure.stops[idx].coords, 5.1);
      }
    },
    [activeFigure, handleFlyTo]
  );

  return (
    <main
      className={`relative h-dvh w-screen overflow-hidden ${
        theme === 'dark' ? 'bg-[#111922]' : 'bg-[#cddce2]'
      }`}
    >
      <HistoryMap
        epoch={currentEpoch}
        events={epochEvents}
        routes={epochRoutes}
        adminRegions={epochAdminRegions}
        ancientCities={epochAncientCities}
        waterways={epochWaterways}
        subdivisions={epochSubdivisions}
        activeFigure={figurePanelOpen ? activeFigure : null}
        figureStopIndex={figureStopIndex}
        layers={layers}
        isGlobe={isGlobe}
        theme={theme}
        selected={selected}
        flyTarget={flyTarget}
        onSelectPolity={handleSelectPolity}
        onSelectEvent={handleSelectEvent}
        onSelectRoute={handleSelectRoute}
        onSelectFigureStop={handleSelectFigureStop}
      />

      <SearchBar
        polities={POLITIES}
        events={HISTORICAL_EVENTS}
        routes={HISTORICAL_ROUTES}
        onPickPolity={handleSearchPolity}
        onPickEvent={handleSearchEvent}
        onPickRoute={handleSearchRoute}
      />

      <LayerControl
        layers={layers}
        isGlobe={isGlobe}
        theme={theme}
        figureModeOpen={figurePanelOpen}
        onToggleLayer={handleToggleLayer}
        onToggleGlobe={() => setIsGlobe((v) => !v)}
        onToggleTheme={() => setTheme((t) => (t === 'parchment' ? 'dark' : 'parchment'))}
        onToggleFigureMode={() => {
          setFigurePanelOpen((open) => {
            const next = !open;
            if (next && !activeFigure) {
              handleSelectFigure(HISTORICAL_FIGURES[0]);
            } else if (!next) {
              setIsWalkingFigure(false);
            }
            return next;
          });
        }}
        onOpenCompare={() => {
          setIsPlaying(false);
          setCompareOpen(true);
        }}
        onFocusChina={() => handleFlyTo([104.5, 34.5], 3.6)}
        onFocusWorld={() => handleFlyTo([62, 30], 1.9)}
      />

      {figurePanelOpen && (
        <FigureJourneyPanel
          figures={HISTORICAL_FIGURES}
          activeFigure={activeFigure}
          stopIndex={figureStopIndex}
          isWalking={isWalkingFigure}
          theme={theme}
          onSelectFigure={handleSelectFigure}
          onSelectStop={handleSelectFigureStop}
          onToggleWalk={() => {
            if (activeFigure && figureStopIndex >= activeFigure.stops.length - 1) {
              setFigureStopIndex(0);
            }
            setIsWalkingFigure((v) => !v);
          }}
          onClose={() => {
            setIsWalkingFigure(false);
            setFigurePanelOpen(false);
          }}
        />
      )}

      <DetailDrawer
        open={drawerOpen}
        epoch={currentEpoch}
        selected={selected}
        epochEvents={epochEvents}
        epochRoutes={epochRoutes}
        allPolities={POLITIES}
        allEvents={HISTORICAL_EVENTS}
        allRoutes={HISTORICAL_ROUTES}
        onToggleOpen={() => setDrawerOpen((v) => !v)}
        onClearSelection={() => setSelected(null)}
        onSelectPolity={(p) => handleSelectPolity(p)}
        onSelectEvent={handleSelectEvent}
        onSelectRoute={handleSelectRoute}
        onFlyTo={handleFlyTo}
        onShare={handleShare}
        onOpenFeedback={() => setFeedbackOpen(true)}
      />

      {/* Top-left compact map legend + clickable academic disclaimer (desktop only; mobile renders inside TimelineBar footer) */}
      <div className="pointer-events-none fixed left-3 top-[66px] z-10 hidden flex-col items-start gap-1 font-sans-ui sm:left-5 sm:top-[70px] md:flex">
        <div className="flex items-center gap-2.5 rounded-lg border border-[#8b6c48]/25 bg-[#faf6ec]/88 px-2.5 py-1 text-[10px] text-[#4a3a28] shadow-xs backdrop-blur-sm">
          <span>🏛️ 古都</span>
          <span>⚔️ 战役</span>
          <span>👑 政治</span>
          <span>📜 文化</span>
          <span>🧭 探索</span>
          <span className="flex items-center gap-1">
            <span className="inline-block h-0.5 w-3 border-t-2 border-dashed border-[#b45309]" />
            古道/航线
          </span>
        </div>
        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setDisclaimerOpen(true)}
            className="rounded-md border border-[#8b6c48]/20 bg-[#faf6ec]/82 px-2 py-0.5 text-[10px] text-[#6d5b47] backdrop-blur-xs transition hover:border-[#8b6c48]/45 hover:text-[#2c241b]"
          >
            历史政权疆域示意 · 非标准测绘地图，不代表现代国界 · ⓘ 免责与数据声明
          </button>
          {showIcpFiling && (
            <a
              href="https://beian.miit.gov.cn/"
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-[#8b6c48]/20 bg-[#faf6ec]/82 px-2 py-0.5 text-[10px] text-[#6d5b47] backdrop-blur-xs transition hover:border-[#8b6c48]/45 hover:text-[#2c241b]"
            >
              豫ICP备16006678号
            </a>
          )}
        </div>
      </div>

      <TimelineBar
        epochs={EPOCHS}
        currentIndex={epochIndex}
        isPlaying={isPlaying}
        playSpeed={playSpeed}
        showIcpFiling={showIcpFiling}
        onOpenDisclaimer={() => setDisclaimerOpen(true)}
        onSelectIndex={(idx) => {
          setIsPlaying(false);
          setEpochIndex(idx);
          setSelected(null);
        }}
        onTogglePlay={() => {
          if (epochIndex >= EPOCHS.length - 1) {
            setEpochIndex(0);
          }
          setIsPlaying((v) => !v);
        }}
        onChangeSpeed={setPlaySpeed}
      />

      <FeedbackModal
        open={feedbackOpen}
        epoch={currentEpoch}
        selected={selected}
        onClose={() => setFeedbackOpen(false)}
      />

      <DisclaimerModal
        open={disclaimerOpen}
        showIcpFiling={showIcpFiling}
        onClose={() => setDisclaimerOpen(false)}
      />

      {compareOpen && (
        <CompareView
          epochs={EPOCHS}
          initialLeftIndex={epochIndex}
          initialRightIndex={epochIndex === 18 ? 5 : 18}
          theme={theme}
          onClose={() => setCompareOpen(false)}
        />
      )}

      {toastMsg && (
        <div className="pointer-events-none fixed left-1/2 top-16 z-50 -translate-x-1/2 rounded-full bg-[#2c241b] px-4 py-1.5 font-sans-ui text-xs text-[#faf6ec] shadow-lg">
          {toastMsg}
        </div>
      )}
    </main>
  );
}
