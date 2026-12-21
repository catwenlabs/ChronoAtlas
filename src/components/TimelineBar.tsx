import { useEffect, useRef } from 'react';
import { Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import { Epoch } from '../types/history';

interface TimelineBarProps {
  epochs: Epoch[];
  currentIndex: number;
  isPlaying: boolean;
  playSpeed: number;
  onSelectIndex: (index: number) => void;
  onTogglePlay: () => void;
  onChangeSpeed: (speed: number) => void;
  showIcpFiling?: boolean;
  onOpenDisclaimer?: () => void;
}

export function TimelineBar({
  epochs,
  currentIndex,
  isPlaying,
  playSpeed,
  onSelectIndex,
  onTogglePlay,
  onChangeSpeed,
  showIcpFiling,
  onOpenDisclaimer,
}: TimelineBarProps) {
  const current = epochs[currentIndex];
  const progressPct = epochs.length > 1 ? (currentIndex / (epochs.length - 1)) * 100 : 0;
  const activeBtnRef = useRef<HTMLButtonElement | null>(null);

  // Keep active dynasty centered on horizontal touch scrollbars (mobile)
  useEffect(() => {
    activeBtnRef.current?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [currentIndex]);

  return (
    <div className="pointer-events-auto fixed inset-x-0 bottom-0 z-20 px-2.5 pb-[max(0.6rem,env(safe-area-inset-bottom))] sm:px-5 sm:pb-4">
      <div className="mx-auto max-w-6xl rounded-2xl border border-[#8b6c48]/30 bg-[#faf6ec]/92 px-3 py-2 shadow-[0_10px_35px_rgba(44,36,27,0.18)] backdrop-blur-md sm:px-4 sm:py-3">
        {/* Top row: current era info + playback controls */}
        <div className="mb-1.5 flex items-center justify-between gap-2 sm:mb-2.5">
          <div className="flex items-center gap-2.5">
            <span className="rounded-md bg-[#b83b2a] px-2.5 py-0.5 font-serif-title text-sm font-semibold tracking-wider text-[#faf6ec] shadow-xs">
              {current.dynastyShort}
            </span>
            <span className="font-sans-ui text-xs font-semibold tracking-wide text-[#7c5c3b] sm:text-sm">
              {current.label}
            </span>
            <span className="hidden text-[#8b6c48]/40 sm:inline">|</span>
            <span className="hidden font-serif-title text-sm font-medium text-[#2c241b] md:inline">
              {current.title}
            </span>
          </div>

          <div className="flex items-center gap-1.5 font-sans-ui">
            <button
              type="button"
              onClick={() => onSelectIndex(Math.max(0, currentIndex - 1))}
              disabled={currentIndex === 0}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#8b6c48]/25 bg-white/60 text-[#4a3a28] transition hover:bg-[#efe6d2] disabled:opacity-35"
              title="上一个时期"
            >
              <SkipBack className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={onTogglePlay}
              className="flex h-8 items-center gap-1.5 rounded-lg bg-[#2c241b] px-3 text-xs font-medium text-[#faf6ec] shadow-xs transition hover:bg-[#463829]"
              title={isPlaying ? '暂停演进' : '播放历史演进'}
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{isPlaying ? '暂停' : '演进'}</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectIndex(Math.min(epochs.length - 1, currentIndex + 1))}
              disabled={currentIndex === epochs.length - 1}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#8b6c48]/25 bg-white/60 text-[#4a3a28] transition hover:bg-[#efe6d2] disabled:opacity-35"
              title="下一个时期"
            >
              <SkipForward className="h-3.5 w-3.5" />
            </button>

            <div className="ml-1 hidden items-center rounded-lg border border-[#8b6c48]/25 bg-white/50 p-0.5 sm:flex">
              {[0.5, 1, 2].map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => onChangeSpeed(spd)}
                  className={`rounded-md px-2 py-1 text-[11px] font-medium transition ${
                    playSpeed === spd
                      ? 'bg-[#8b6c48] text-white'
                      : 'text-[#5c4832] hover:bg-[#efe6d2]'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Dynasty Timeline Track */}
        <div className="no-scrollbar relative overflow-x-auto pb-0.5 pt-1">
          <div className="relative min-w-[1040px]">
            {/* Base track line: passes dead-center through the h-5 (20px) dot row and connects first-dot center to last-dot center */}
            <div
              className="pointer-events-none absolute top-[9px] h-[2px] rounded-full bg-[#d8cbb4]"
              style={{
                left: `calc(100% / ${epochs.length * 2})`,
                right: `calc(100% / ${epochs.length * 2})`,
              }}
            />
            {/* Active progress line */}
            <div
              className="pointer-events-none absolute top-[9px] h-[2px] rounded-full bg-gradient-to-r from-[#b83b2a] to-[#d97706] transition-all duration-300"
              style={{
                left: `calc(100% / ${epochs.length * 2})`,
                width: `calc((100% - 100% / ${epochs.length}) * ${progressPct / 100})`,
              }}
            />

            <div className="relative flex items-start">
              {epochs.map((ep, idx) => {
                const isActive = idx === currentIndex;
                const isPast = idx < currentIndex;
                return (
                  <button
                    key={ep.year}
                    ref={isActive ? activeBtnRef : null}
                    type="button"
                    onClick={() => onSelectIndex(idx)}
                    className="group flex flex-1 flex-col items-center focus:outline-none"
                  >
                    <span className="flex h-5 w-5 items-center justify-center">
                      <span
                        className={`relative z-10 block rounded-full border-2 transition-all duration-200 ${
                          isActive
                            ? 'h-4 w-4 border-[#faf6ec] bg-[#b83b2a] ring-2 ring-[#b83b2a]/40'
                            : isPast
                              ? 'h-3 w-3 border-[#faf6ec] bg-[#c07a45] group-hover:scale-125'
                              : 'h-3 w-3 border-[#b6a489] bg-[#faf6ec] group-hover:scale-125 group-hover:border-[#b83b2a]'
                        }`}
                      />
                    </span>
                    <span
                      className={`mt-1 whitespace-nowrap font-serif-title text-[11px] transition-colors ${
                        isActive
                          ? 'font-bold text-[#b83b2a]'
                          : 'text-[#5c4832] group-hover:text-[#2c241b]'
                      }`}
                    >
                      {ep.dynastyShort}
                    </span>
                    <span className="font-sans-ui text-[9px] text-[#8b775e]">
                      {ep.year < 0 ? `前${Math.abs(ep.year)}` : ep.year}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile-only compact disclaimer + ICP footer inside TimelineBar (zero overlap with top controls) */}
        <div className="mt-1.5 flex items-center justify-center gap-2 border-t border-[#8b6c48]/15 pt-1 font-sans-ui text-[10px] text-[#7c6953] md:hidden">
          {onOpenDisclaimer && (
            <button
              type="button"
              onClick={onOpenDisclaimer}
              className="transition hover:text-[#2c241b]"
            >
              ⓘ 历史示意 · 非标准地图声明
            </button>
          )}
          {showIcpFiling && (
            <>
              <span className="text-[#8b6c48]/35">|</span>
              <a
                href="https://beian.miit.gov.cn/"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-[#2c241b]"
              >
                豫ICP备16006678号
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
