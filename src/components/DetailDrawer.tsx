import {
  ChevronRight,
  ChevronLeft,
  ChevronUp,
  ChevronDown,
  MapPin,
  X,
  Compass,
  Route as RouteIcon,
  Globe2,
  Sparkles,
  Share2,
  Flag,
  BookMarked,
} from 'lucide-react';
import {
  DataSourceRef,
  Epoch,
  HistoricalEvent,
  HistoricalRoute,
  Polity,
  SelectedItem,
} from '../types/history';
import { formatYear } from '../data/epochs';

interface DetailDrawerProps {
  open: boolean;
  epoch: Epoch;
  selected: SelectedItem | null;
  epochEvents: HistoricalEvent[];
  epochRoutes: HistoricalRoute[];
  allPolities: Polity[];
  allEvents: HistoricalEvent[];
  allRoutes: HistoricalRoute[];
  onToggleOpen: () => void;
  onClearSelection: () => void;
  onSelectPolity: (polity: Polity) => void;
  onSelectEvent: (event: HistoricalEvent) => void;
  onSelectRoute: (route: HistoricalRoute) => void;
  onFlyTo: (coords: [number, number], zoom?: number) => void;
  onShare: () => void;
  onOpenFeedback: () => void;
}

const CATEGORY_LABELS: Record<HistoricalEvent['category'], { label: string; badge: string }> = {
  war: { label: '重大战役', badge: 'bg-red-100 text-red-800 border-red-200' },
  politics: { label: '政治制度', badge: 'bg-amber-100 text-amber-800 border-amber-200' },
  culture: { label: '文化科技', badge: 'bg-blue-100 text-blue-800 border-blue-200' },
  capital: { label: '重要古都', badge: 'bg-rose-100 text-rose-900 border-rose-200' },
  exploration: { label: '交流探索', badge: 'bg-purple-100 text-purple-800 border-purple-200' },
};

function SourceFooter({
  sources,
  onShare,
  onOpenFeedback,
}: {
  sources?: DataSourceRef[];
  onShare: () => void;
  onOpenFeedback: () => void;
}) {
  const list: DataSourceRef[] =
    sources && sources.length > 0
      ? sources
      : [{ title: '《中国历史地图集》/ 公开历史地理资料' }];

  return (
    <div className="mt-4 border-t border-[#8b6c48]/20 pt-3 font-sans-ui">
      <div className="mb-1.5 flex items-center gap-1 text-[10px] font-semibold tracking-wider text-[#7c5c3b]">
        <BookMarked className="h-3 w-3" />
        <span>参考史料与数据源</span>
      </div>
      <ul className="space-y-0.5 text-[11px] text-[#6d5b47]">
        {list.map((s, idx) => (
          <li key={idx} className="leading-4">
            • {s.title}
            {s.note ? `（${s.note}）` : ''}
          </li>
        ))}
      </ul>

      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={onShare}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#8b6c48]/25 bg-white/75 px-2.5 py-1.5 text-[11px] font-medium text-[#4a3a28] transition hover:bg-[#efe6d2]"
        >
          <Share2 className="h-3 w-3" />
          <span>复制分享链接</span>
        </button>
        <button
          type="button"
          onClick={onOpenFeedback}
          className="flex items-center justify-center gap-1 rounded-lg border border-[#8b6c48]/25 bg-white/75 px-2.5 py-1.5 text-[11px] font-medium text-[#7c5c3b] transition hover:bg-[#efe6d2] hover:text-[#9a2e20]"
          title="报告疆域、年份或坐标误差"
        >
          <Flag className="h-3 w-3" />
          <span>纠错</span>
        </button>
      </div>
    </div>
  );
}

export function DetailDrawer({
  open,
  epoch,
  selected,
  epochEvents,
  epochRoutes,
  allPolities,
  allEvents,
  allRoutes,
  onToggleOpen,
  onClearSelection,
  onSelectPolity,
  onSelectEvent,
  onSelectRoute,
  onFlyTo,
  onShare,
  onOpenFeedback,
}: DetailDrawerProps) {
  const featuredPolityObjs = epoch.featuredPolities
    .map((id) => allPolities.find((p) => p.id === id))
    .filter((p): p is Polity => Boolean(p));

  const mobileCollapsedTitle = selected
    ? selected.type === 'polity'
      ? selected.polity.nameZh
      : selected.type === 'event'
        ? selected.event.nameZh
        : selected.route.nameZh
    : `${epoch.dynastyShort} · ${epoch.title}`;

  return (
    <>
      {/* Mobile bottom-sheet toggle pill (visible on < md) */}
      <div className="pointer-events-auto fixed bottom-[calc(154px+max(0.6rem,env(safe-area-inset-bottom)))] left-1/2 z-30 -translate-x-1/2 md:hidden">
        <button
          type="button"
          onClick={onToggleOpen}
          className="flex items-center gap-1.5 rounded-full border border-[#8b6c48]/35 bg-[#faf6ec]/95 px-3.5 py-1.5 font-sans-ui text-xs font-medium text-[#2c241b] shadow-lg backdrop-blur-md"
        >
          {open ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
          <span className="max-w-[200px] truncate">{open ? '收起百科面板' : mobileCollapsedTitle}</span>
        </button>
      </div>

      {/* Responsive Container: Mobile bottom sheet / Desktop right drawer */}
      <div className="pointer-events-none fixed inset-x-2.5 bottom-[calc(194px+max(0.6rem,env(safe-area-inset-bottom)))] z-10 flex items-end justify-center md:inset-x-auto md:bottom-[156px] md:right-5 md:top-[68px] md:items-start md:justify-end">
        {/* Desktop collapse/expand handle */}
        <button
          type="button"
          onClick={onToggleOpen}
          className="pointer-events-auto mr-1.5 mt-3 hidden h-9 w-7 items-center justify-center rounded-l-lg border border-r-0 border-[#8b6c48]/30 bg-[#faf6ec]/92 text-[#5c4832] shadow-md backdrop-blur-md transition hover:bg-[#efe6d2] md:flex"
          title={open ? '收起侧边栏' : '展开百科与同期世界'}
        >
          {open ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>

        {open && (
          <aside className="pointer-events-auto flex max-h-[42dvh] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-[#8b6c48]/30 bg-[#faf6ec]/95 shadow-[0_12px_36px_rgba(44,36,27,0.2)] backdrop-blur-md md:max-h-full md:w-[344px]">
            <div className="mx-auto mt-2 h-1 w-9 shrink-0 rounded-full bg-[#8b6c48]/30 md:hidden" />
            {selected ? (
              <div className="flex flex-1 flex-col overflow-y-auto p-4">
                {/* Header */}
                <div className="mb-3 flex items-start justify-between gap-2 border-b border-[#8b6c48]/20 pb-3">
                  <div>
                    {selected.type === 'polity' && (
                      <>
                        <div className="flex items-center gap-2">
                          <span
                            className="h-3 w-3 shrink-0 rounded-full"
                            style={{ backgroundColor: selected.polity.color }}
                          />
                          <h2 className="font-serif-title text-lg font-bold text-[#2c241b]">
                            {selected.polity.nameZh}
                          </h2>
                        </div>
                        <p className="mt-0.5 font-sans-ui text-xs text-[#7c5c3b]">
                          {selected.polity.nameEn}
                          {selected.polity.startYear !== 0 || selected.polity.endYear !== 0
                            ? ` · ${formatYear(selected.polity.startYear)} — ${formatYear(selected.polity.endYear)}`
                            : ''}
                        </p>
                      </>
                    )}

                    {selected.type === 'event' && (
                      <>
                        <span
                          className={`mb-1.5 inline-block rounded-md border px-2 py-0.5 font-sans-ui text-[10px] font-medium ${
                            CATEGORY_LABELS[selected.event.category].badge
                          }`}
                        >
                          {CATEGORY_LABELS[selected.event.category].label}
                        </span>
                        <h2 className="font-serif-title text-lg font-bold text-[#2c241b]">
                          {selected.event.nameZh}
                        </h2>
                        <p className="mt-0.5 font-sans-ui text-xs text-[#7c5c3b]">
                          {formatYear(selected.event.startYear)}
                          {selected.event.endYear !== selected.event.startYear
                            ? ` — ${formatYear(selected.event.endYear)}`
                            : ''}{' '}
                          · {selected.event.locationName}
                        </p>
                      </>
                    )}

                    {selected.type === 'route' && (
                      <>
                        <span className="mb-1.5 inline-block rounded-md border border-amber-300 bg-amber-100/80 px-2 py-0.5 font-sans-ui text-[10px] font-medium text-amber-900">
                          历史路线
                        </span>
                        <h2 className="font-serif-title text-lg font-bold text-[#2c241b]">
                          {selected.route.nameZh}
                        </h2>
                        <p className="mt-0.5 font-sans-ui text-xs text-[#7c5c3b]">
                          活跃时期：{formatYear(selected.route.startYear)} —{' '}
                          {formatYear(selected.route.endYear)}
                        </p>
                      </>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={onClearSelection}
                    className="rounded-lg p-1 text-[#7c5c3b] transition hover:bg-[#efe6d2] hover:text-[#2c241b]"
                    title="返回本期概览"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Body */}
                {selected.type === 'polity' && (
                  <div className="space-y-4 font-sans-ui text-xs leading-relaxed text-[#3d3125]">
                    <p className="text-[13px] leading-6">{selected.polity.summary}</p>

                    {selected.polity.capital && (
                      <button
                        type="button"
                        onClick={() => onFlyTo(selected.polity.capital!.coords, 5.2)}
                        className="flex w-full items-center justify-between rounded-xl border border-[#8b6c48]/25 bg-[#f4ecdc] px-3 py-2 text-left transition hover:bg-[#ebe0c8]"
                      >
                        <span className="flex items-center gap-2 font-medium text-[#2c241b]">
                          <MapPin className="h-3.5 w-3.5 text-[#b83b2a]" />
                          主要都城：{selected.polity.capital.name}
                        </span>
                        <span className="text-[11px] text-[#9a2e20]">定位 →</span>
                      </button>
                    )}

                    {selected.polity.tags && selected.polity.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {selected.polity.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-[#8b6c48]/25 bg-white/60 px-2.5 py-0.5 text-[11px] text-[#6d553b]"
                          >
                            # {t}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Linked events via polityId */}
                    {(() => {
                      const linkedEvents = allEvents.filter((e) =>
                        e.polityIds?.includes(selected.polity.id)
                      );
                      if (linkedEvents.length === 0) return null;
                      return (
                        <div>
                          <div className="mb-1.5 text-[11px] font-semibold tracking-wider text-[#7c5c3b]">
                            关联历史事件与古都
                          </div>
                          <div className="space-y-1.5">
                            {linkedEvents.map((ev) => (
                              <button
                                key={ev.id}
                                type="button"
                                onClick={() => onSelectEvent(ev)}
                                className="flex w-full items-center justify-between rounded-lg border border-[#8b6c48]/20 bg-white/60 px-2.5 py-2 text-left transition hover:bg-[#efe6d2]"
                              >
                                <span className="font-medium text-[#2c241b]">{ev.nameZh}</span>
                                <span className="text-[10px] text-[#7c5c3b]">
                                  {formatYear(ev.startYear)}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })()}

                    {/* Linked routes */}
                    {(() => {
                      const linkedRoutes = allRoutes.filter((r) =>
                        r.polityIds?.includes(selected.polity.id)
                      );
                      if (linkedRoutes.length === 0) return null;
                      return (
                        <div>
                          <div className="mb-1.5 text-[11px] font-semibold tracking-wider text-[#7c5c3b]">
                            关联历史路线
                          </div>
                          <div className="space-y-1.5">
                            {linkedRoutes.map((rt) => (
                              <button
                                key={rt.id}
                                type="button"
                                onClick={() => onSelectRoute(rt)}
                                className="flex w-full items-center gap-2 rounded-lg border border-[#8b6c48]/20 bg-white/60 px-2.5 py-2 text-left transition hover:bg-[#efe6d2]"
                              >
                                <RouteIcon className="h-3.5 w-3.5" style={{ color: rt.color }} />
                                <span className="font-medium text-[#2c241b]">{rt.nameZh}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })()}

                    <SourceFooter
                      sources={selected.polity.sources}
                      onShare={onShare}
                      onOpenFeedback={onOpenFeedback}
                    />
                  </div>
                )}

                {selected.type === 'event' && (
                  <div className="space-y-4 font-sans-ui text-xs leading-relaxed text-[#3d3125]">
                    <p className="text-[13px] leading-6">{selected.event.summary}</p>
                    <button
                      type="button"
                      onClick={() => onFlyTo(selected.event.coords, 5.5)}
                      className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#b83b2a] px-3 py-2 text-xs font-medium text-white shadow-xs transition hover:bg-[#9a2e20]"
                    >
                      <Compass className="h-3.5 w-3.5" />
                      在地图中居中定位
                    </button>

                    {selected.event.polityIds && selected.event.polityIds.length > 0 && (
                      <div>
                        <div className="mb-1.5 text-[11px] font-semibold tracking-wider text-[#7c5c3b]">
                          关联政权
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {selected.event.polityIds.map((pid) => {
                            const p = allPolities.find((x) => x.id === pid);
                            if (!p) return null;
                            return (
                              <button
                                key={pid}
                                type="button"
                                onClick={() => onSelectPolity(p)}
                                className="flex items-center gap-1.5 rounded-lg border border-[#8b6c48]/25 bg-white/70 px-2.5 py-1.5 text-xs font-medium text-[#2c241b] transition hover:bg-[#efe6d2]"
                              >
                                <span
                                  className="h-2.5 w-2.5 rounded-full"
                                  style={{ backgroundColor: p.color }}
                                />
                                {p.nameZh}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <SourceFooter
                      sources={selected.event.sources}
                      onShare={onShare}
                      onOpenFeedback={onOpenFeedback}
                    />
                  </div>
                )}

                {selected.type === 'route' && (
                  <div className="space-y-4 font-sans-ui text-xs leading-relaxed text-[#3d3125]">
                    <p className="text-[13px] leading-6">{selected.route.summary}</p>
                    {selected.route.waypoints && selected.route.waypoints.length > 0 && (
                      <div>
                        <div className="mb-1.5 text-[11px] font-semibold tracking-wider text-[#7c5c3b]">
                          途经重要节点（点击定位）
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {selected.route.waypoints.map((wp) => (
                            <button
                              key={wp.name}
                              type="button"
                              onClick={() => onFlyTo(wp.coords, 5)}
                              className="flex items-center gap-1 rounded-lg border border-[#8b6c48]/25 bg-white/70 px-2.5 py-1 text-xs text-[#2c241b] transition hover:bg-[#efe6d2]"
                            >
                              <MapPin className="h-3 w-3 text-[#b45309]" />
                              {wp.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <SourceFooter
                      sources={selected.route.sources}
                      onShare={onShare}
                      onOpenFeedback={onOpenFeedback}
                    />
                  </div>
                )}
              </div>
            ) : (
              /* Default view: Current Epoch China + Sync World Overview */
              <div className="flex flex-1 flex-col overflow-y-auto p-4 font-sans-ui">
                <div className="mb-3 border-b border-[#8b6c48]/20 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[#b83b2a] px-2 py-0.5 font-serif-title text-xs font-bold text-[#faf6ec]">
                      {epoch.dynastyShort}
                    </span>
                    <span className="text-xs font-semibold text-[#7c5c3b]">{epoch.label}</span>
                  </div>
                  <h2 className="mt-1.5 font-serif-title text-base font-bold text-[#2c241b]">
                    {epoch.title}
                  </h2>
                </div>

                <div className="space-y-3.5 text-xs">
                  {/* China Summary */}
                  <div className="rounded-xl border border-[#b83b2a]/20 bg-[#b83b2a]/[0.05] p-3">
                    <div className="mb-1 flex items-center gap-1.5 font-semibold text-[#9a2e20]">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>华夏格局</span>
                    </div>
                    <p className="leading-5 text-[#3d3125]">{epoch.chinaSummary}</p>
                  </div>

                  {/* Sync World Summary */}
                  <div className="rounded-xl border border-[#8b6c48]/20 bg-[#f4ecdc]/75 p-3">
                    <div className="mb-1 flex items-center gap-1.5 font-semibold text-[#6d553b]">
                      <Globe2 className="h-3.5 w-3.5" />
                      <span>同期世界</span>
                    </div>
                    <p className="leading-5 text-[#4a3a28]">{epoch.worldSummary}</p>
                  </div>

                  {/* Featured Polities */}
                  {featuredPolityObjs.length > 0 && (
                    <div>
                      <div className="mb-1.5 text-[11px] font-semibold tracking-wider text-[#7c5c3b]">
                        本期主要政权（点击定位）
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {featuredPolityObjs.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => onSelectPolity(p)}
                            className="flex items-center gap-2 rounded-lg border border-[#8b6c48]/20 bg-white/70 px-2.5 py-2 text-left transition hover:border-[#b83b2a]/40 hover:bg-[#efe6d2]"
                          >
                            <span
                              className="h-2.5 w-2.5 shrink-0 rounded-full"
                              style={{ backgroundColor: p.color }}
                            />
                            <span className="truncate font-medium text-[#2c241b]">{p.nameZh}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Current Epoch Events */}
                  {epochEvents.length > 0 && (
                    <div>
                      <div className="mb-1.5 text-[11px] font-semibold tracking-wider text-[#7c5c3b]">
                        本期历史事件与古都（{epochEvents.length}）
                      </div>
                      <div className="space-y-1.5">
                        {epochEvents.map((ev) => (
                          <button
                            key={ev.id}
                            type="button"
                            onClick={() => onSelectEvent(ev)}
                            className="flex w-full items-center justify-between gap-2 rounded-lg border border-[#8b6c48]/15 bg-white/65 px-2.5 py-2 text-left transition hover:bg-[#efe6d2]"
                          >
                            <div className="min-w-0">
                              <div className="truncate font-medium text-[#2c241b]">{ev.nameZh}</div>
                              <div className="truncate text-[10px] text-[#7c5c3b]">
                                {ev.locationName}
                              </div>
                            </div>
                            <span className="shrink-0 text-[10px] font-medium text-[#9a2e20]">
                              {ev.startYear < 0 ? `前${Math.abs(ev.startYear)}` : ev.startYear}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Current Epoch Routes */}
                  {epochRoutes.length > 0 && (
                    <div>
                      <div className="mb-1.5 text-[11px] font-semibold tracking-wider text-[#7c5c3b]">
                        本期交通与探索路线
                      </div>
                      <div className="space-y-1.5">
                        {epochRoutes.map((rt) => (
                          <button
                            key={rt.id}
                            type="button"
                            onClick={() => onSelectRoute(rt)}
                            className="flex w-full items-center gap-2 rounded-lg border border-[#8b6c48]/15 bg-white/65 px-2.5 py-2 text-left transition hover:bg-[#efe6d2]"
                          >
                            <RouteIcon className="h-3.5 w-3.5 shrink-0" style={{ color: rt.color }} />
                            <span className="truncate font-medium text-[#2c241b]">{rt.nameZh}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <SourceFooter
                    sources={epoch.sources}
                    onShare={onShare}
                    onOpenFeedback={onOpenFeedback}
                  />
                </div>
              </div>
            )}
          </aside>
        )}
      </div>
    </>
  );
}
