import { ChevronLeft, ChevronRight, MapPin, Pause, Play, User, X } from 'lucide-react';
import { HistoricalFigure } from '../data/figures';
import { ThemeMode } from '../types/history';

interface FigureJourneyPanelProps {
  figures: HistoricalFigure[];
  activeFigure: HistoricalFigure | null;
  stopIndex: number;
  isWalking: boolean;
  theme: ThemeMode;
  onSelectFigure: (fig: HistoricalFigure) => void;
  onSelectStop: (index: number) => void;
  onToggleWalk: () => void;
  onClose: () => void;
}

export function FigureJourneyPanel({
  figures,
  activeFigure,
  stopIndex,
  isWalking,
  theme,
  onSelectFigure,
  onSelectStop,
  onToggleWalk,
  onClose,
}: FigureJourneyPanelProps) {
  const isDark = theme === 'dark';
  const currentStop = activeFigure ? activeFigure.stops[stopIndex] : null;

  return (
    <div className="pointer-events-auto fixed inset-x-3 top-[108px] z-20 font-sans-ui sm:inset-x-auto sm:left-5 sm:top-[130px] sm:w-[340px]">
      <div
        className={`max-h-[42dvh] overflow-y-auto rounded-2xl border p-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.22)] backdrop-blur-md sm:max-h-none ${
          isDark
            ? 'border-[#d4a853]/30 bg-[#171c22]/94 text-[#efe6d2]'
            : 'border-[#8b6c48]/35 bg-[#faf6ec]/95 text-[#2c241b]'
        }`}
      >
        <div className="mb-2.5 flex items-center justify-between border-b border-current/15 pb-2">
          <div className="flex items-center gap-1.5">
            <User className="h-4 w-4 text-[#b83b2a]" />
            <span className="font-serif-title text-sm font-bold">历史人物一生轨迹</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 opacity-70 transition hover:bg-current/10 hover:opacity-100"
            title="退出人物轨迹"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Figure picker pills */}
        <div className="mb-3 flex flex-wrap gap-1.5">
          {figures.map((fig) => {
            const active = activeFigure?.id === fig.id;
            return (
              <button
                key={fig.id}
                type="button"
                onClick={() => onSelectFigure(fig)}
                className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                  active
                    ? 'border-transparent text-white shadow-xs'
                    : isDark
                      ? 'border-[#d4a853]/25 bg-white/5 text-[#d7cbb5] hover:bg-white/10'
                      : 'border-[#8b6c48]/25 bg-white/75 text-[#4a3a28] hover:bg-[#efe6d2]'
                }`}
                style={active ? { backgroundColor: fig.color } : undefined}
              >
                <span>{fig.nameZh}</span>
              </button>
            );
          })}
        </div>

        {activeFigure && currentStop && (
          <div className="space-y-2.5">
            <div>
              <div className="flex items-center justify-between text-[11px] opacity-75">
                <span>{activeFigure.title}</span>
                <span>{activeFigure.eraLabel}</span>
              </div>
              <div className="mt-1 flex items-center gap-1.5">
                <span
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white"
                  style={{ backgroundColor: activeFigure.color }}
                >
                  {stopIndex + 1}
                </span>
                <span className="font-serif-title text-sm font-bold">{currentStop.placeZh}</span>
                <span className="text-[11px] opacity-70">（今{currentStop.modernName}）</span>
              </div>
              <div className="mt-0.5 flex items-center gap-1 text-[11px] text-[#b83b2a]">
                <MapPin className="h-3 w-3" />
                <span>{currentStop.yearLabel}</span>
              </div>
            </div>

            {currentStop.quote && (
              <blockquote
                className={`rounded-lg border-l-2 px-2.5 py-1.5 font-serif-title text-xs italic ${
                  isDark
                    ? 'border-[#d4a853] bg-white/5 text-[#f3dfae]'
                    : 'border-[#b83b2a] bg-[#f4ecdc] text-[#5c3520]'
                }`}
              >
                “{currentStop.quote}”
              </blockquote>
            )}

            <p className="text-xs leading-5 opacity-90">{currentStop.story}</p>

            {/* Step dots */}
            <div className="flex items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-1">
                {activeFigure.stops.map((s, idx) => (
                  <button
                    key={s.placeZh + idx}
                    type="button"
                    onClick={() => onSelectStop(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === stopIndex ? 'w-5' : 'w-2 opacity-35 hover:opacity-70'
                    }`}
                    style={{ backgroundColor: activeFigure.color }}
                    title={`${idx + 1}. ${s.placeZh}`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onSelectStop(Math.max(0, stopIndex - 1))}
                  disabled={stopIndex === 0}
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-current/20 disabled:opacity-30"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onToggleWalk}
                  className="flex h-7 items-center gap-1 rounded-lg px-2.5 text-[11px] font-medium text-white"
                  style={{ backgroundColor: activeFigure.color }}
                >
                  {isWalking ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  <span>{isWalking ? '暂停' : '漫游'}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onSelectStop(Math.min(activeFigure.stops.length - 1, stopIndex + 1))
                  }
                  disabled={stopIndex === activeFigure.stops.length - 1}
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-current/20 disabled:opacity-30"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
