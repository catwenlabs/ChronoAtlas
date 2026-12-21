import { useMemo, useState } from 'react';
import { Search, X, MapPin, Route as RouteIcon, Shield } from 'lucide-react';
import { HistoricalEvent, HistoricalRoute, Polity } from '../types/history';
import { formatYear } from '../data/epochs';

interface SearchBarProps {
  polities: Polity[];
  events: HistoricalEvent[];
  routes: HistoricalRoute[];
  onPickPolity: (polity: Polity) => void;
  onPickEvent: (event: HistoricalEvent) => void;
  onPickRoute: (route: HistoricalRoute) => void;
}

export function SearchBar({
  polities,
  events,
  routes,
  onPickPolity,
  onPickEvent,
  onPickRoute,
}: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const matchedPolities = polities
      .filter(
        (p) =>
          p.nameZh.toLowerCase().includes(q) ||
          p.nameEn.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q)
      )
      .slice(0, 5)
      .map((p) => ({ kind: 'polity' as const, item: p }));

    const matchedEvents = events
      .filter(
        (e) =>
          e.nameZh.toLowerCase().includes(q) ||
          e.locationName.toLowerCase().includes(q) ||
          e.summary.toLowerCase().includes(q)
      )
      .slice(0, 5)
      .map((e) => ({ kind: 'event' as const, item: e }));

    const matchedRoutes = routes
      .filter((r) => r.nameZh.toLowerCase().includes(q) || r.summary.toLowerCase().includes(q))
      .slice(0, 3)
      .map((r) => ({ kind: 'route' as const, item: r }));

    return [...matchedPolities, ...matchedEvents, ...matchedRoutes];
  }, [query, polities, events, routes]);

  return (
    <div className="pointer-events-auto fixed inset-x-3 top-3 z-20 flex flex-col gap-2 sm:inset-x-auto sm:left-5 sm:top-4">
      <div className="flex items-center gap-2.5 rounded-xl border border-[#8b6c48]/30 bg-[#faf6ec]/92 px-3 py-2 shadow-[0_6px_24px_rgba(44,36,27,0.14)] backdrop-blur-md sm:gap-3 sm:px-3.5">
        <div className="flex shrink-0 items-center gap-2 border-r border-[#8b6c48]/25 pr-2.5 sm:pr-3">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#b83b2a] font-serif-title text-sm font-bold text-[#faf6ec] shadow-xs">
            史
          </div>
          <div className="leading-tight">
            <div className="font-serif-title text-sm font-bold tracking-wider text-[#2c241b]">
              舆图纪年
            </div>
            <div className="hidden font-sans-ui text-[10px] text-[#7c5c3b] sm:block">
              ChronoAtlas
            </div>
          </div>
        </div>

        <div className="relative flex min-w-0 flex-1 items-center sm:w-56 sm:flex-none">
          <Search className="pointer-events-none h-3.5 w-3.5 shrink-0 text-[#8b775e]" />
          <input
            type="text"
            value={query}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 180)}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜朝代、战役、古都、丝路..."
            className="w-full bg-transparent pl-2 pr-5 font-sans-ui text-xs text-[#2c241b] placeholder:text-[#9c8a72] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-0 text-[#8b775e] hover:text-[#2c241b]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {focused && query.trim() && (
        <div className="max-h-72 w-full overflow-y-auto rounded-xl border border-[#8b6c48]/30 bg-[#faf6ec]/96 p-1.5 font-sans-ui shadow-[0_12px_32px_rgba(44,36,27,0.2)] backdrop-blur-md sm:max-h-80 sm:w-96">
          {results.length === 0 ? (
            <div className="px-3 py-4 text-center text-xs text-[#8b775e]">
              未找到与“{query}”相关的朝代或事件
            </div>
          ) : (
            results.map((res) => {
              if (res.kind === 'polity') {
                const p = res.item;
                return (
                  <button
                    key={`p-${p.id}`}
                    type="button"
                    onMouseDown={() => {
                      onPickPolity(p);
                      setQuery('');
                    }}
                    className="flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition hover:bg-[#efe6d2]"
                  >
                    <Shield className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: p.color }} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-serif-title text-xs font-bold text-[#2c241b]">
                          {p.nameZh}
                        </span>
                        <span className="shrink-0 text-[10px] text-[#7c5c3b]">
                          {formatYear(p.startYear)} ~ {formatYear(p.endYear)}
                        </span>
                      </div>
                      <div className="truncate text-[11px] text-[#6d5b47]">{p.summary}</div>
                    </div>
                  </button>
                );
              }
              if (res.kind === 'event') {
                const ev = res.item;
                return (
                  <button
                    key={`e-${ev.id}`}
                    type="button"
                    onMouseDown={() => {
                      onPickEvent(ev);
                      setQuery('');
                    }}
                    className="flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition hover:bg-[#efe6d2]"
                  >
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b83b2a]" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-serif-title text-xs font-bold text-[#2c241b]">
                          {ev.nameZh}
                        </span>
                        <span className="shrink-0 text-[10px] text-[#7c5c3b]">
                          {formatYear(ev.startYear)}
                        </span>
                      </div>
                      <div className="truncate text-[11px] text-[#6d5b47]">{ev.locationName}</div>
                    </div>
                  </button>
                );
              }
              const r = res.item;
              return (
                <button
                  key={`r-${r.id}`}
                  type="button"
                  onMouseDown={() => {
                    onPickRoute(r);
                    setQuery('');
                  }}
                  className="flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition hover:bg-[#efe6d2]"
                >
                  <RouteIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: r.color }} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-serif-title text-xs font-bold text-[#2c241b]">
                        {r.nameZh}
                      </span>
                      <span className="shrink-0 text-[10px] text-[#7c5c3b]">历史路线</span>
                    </div>
                    <div className="truncate text-[11px] text-[#6d5b47]">{r.summary}</div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
