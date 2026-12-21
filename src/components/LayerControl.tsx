import { useState } from 'react';
import {
  Compass,
  Globe,
  Layers,
  Map as MapIcon,
  Swords,
  Crown,
  BookOpen,
  Landmark,
  Navigation,
  Route,
  Tag,
  MapPin,
  Waves,
  Grid2x2,
  Moon,
  Sun,
  User,
  Columns2,
} from 'lucide-react';
import { LayerVisibility, ThemeMode } from '../types/history';

interface LayerControlProps {
  layers: LayerVisibility;
  isGlobe: boolean;
  theme: ThemeMode;
  figureModeOpen: boolean;
  onToggleLayer: (key: keyof LayerVisibility) => void;
  onToggleGlobe: () => void;
  onToggleTheme: () => void;
  onToggleFigureMode: () => void;
  onOpenCompare: () => void;
  onFocusChina: () => void;
  onFocusWorld: () => void;
}

const LAYER_ITEMS: {
  key: keyof LayerVisibility;
  label: string;
  color: string;
  Icon: typeof Layers;
}[] = [
  { key: 'borders', label: '政权疆域', color: '#b83b2a', Icon: MapIcon },
  { key: 'labels', label: '政权名称', color: '#5c4832', Icon: Tag },
  { key: 'places', label: '州省与古地名', color: '#8b5e34', Icon: MapPin },
  { key: 'subdivisions', label: '内部区划界线', color: '#9a3412', Icon: Grid2x2 },
  { key: 'waterways', label: '黄河改道与古运河', color: '#c28b2c', Icon: Waves },
  { key: 'routes', label: '历史路线', color: '#b45309', Icon: Route },
  { key: 'capital', label: '重要古都', color: '#991b1b', Icon: Landmark },
  { key: 'war', label: '重大战役', color: '#dc2626', Icon: Swords },
  { key: 'politics', label: '政治制度', color: '#d97706', Icon: Crown },
  { key: 'culture', label: '文化科技', color: '#2563eb', Icon: BookOpen },
  { key: 'exploration', label: '交流探索', color: '#7c3aed', Icon: Navigation },
];

export function LayerControl({
  layers,
  isGlobe,
  theme,
  figureModeOpen,
  onToggleLayer,
  onToggleGlobe,
  onToggleTheme,
  onToggleFigureMode,
  onOpenCompare,
  onFocusChina,
  onFocusWorld,
}: LayerControlProps) {
  const [open, setOpen] = useState(false);
  const isDark = theme === 'dark';

  const barCls = isDark
    ? 'border-[#d4a853]/30 bg-[#171c22]/92 text-[#efe6d2]'
    : 'border-[#8b6c48]/30 bg-[#faf6ec]/92 text-[#4a3a28]';
  const btnHover = isDark ? 'hover:bg-white/10' : 'hover:bg-[#efe6d2]';

  return (
    <div className="pointer-events-auto fixed right-3 top-[60px] z-20 flex flex-col items-end gap-2 font-sans-ui sm:right-5 sm:top-4">
      <div
        className={`flex items-center gap-1 rounded-xl border p-1 shadow-[0_6px_24px_rgba(44,36,27,0.16)] backdrop-blur-md sm:p-1.5 ${barCls}`}
      >
        <button
          type="button"
          onClick={onFocusChina}
          className="flex items-center gap-1 rounded-lg bg-[#b83b2a]/15 px-2 py-1.5 text-xs font-medium text-[#c44536] transition hover:bg-[#b83b2a]/25"
          title="聚焦中国与东亚"
        >
          <Compass className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">聚焦中国</span>
        </button>

        <button
          type="button"
          onClick={onFocusWorld}
          className={`hidden items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium transition md:flex ${btnHover}`}
          title="查看欧亚与全球格局"
        >
          <span>全球</span>
        </button>

        <div className="h-4 w-px bg-current/15" />

        <button
          type="button"
          onClick={onToggleFigureMode}
          className={`flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium transition ${
            figureModeOpen ? 'bg-[#b83b2a] text-white' : btnHover
          }`}
          title="历史人物一生轨迹漫游"
        >
          <User className="h-3.5 w-3.5" />
          <span>人物轨迹</span>
        </button>

        <button
          type="button"
          onClick={onOpenCompare}
          className={`flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium transition ${btnHover}`}
          title="双年代同步对比"
        >
          <Columns2 className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">双代对比</span>
        </button>

        <div className="h-4 w-px bg-current/15" />

        <button
          type="button"
          onClick={onToggleGlobe}
          className={`flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium transition ${
            isGlobe
              ? isDark
                ? 'bg-[#d4a853] text-[#171c22]'
                : 'bg-[#2c241b] text-[#faf6ec]'
              : btnHover
          }`}
          title="切换 2D 平面 / 3D 地球"
        >
          <Globe className="h-3.5 w-3.5" />
          <span className="hidden lg:inline">{isGlobe ? '3D' : '2D'}</span>
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          className={`flex items-center justify-center rounded-lg p-1.5 transition ${btnHover}`}
          title={isDark ? '切换为复古羊皮纸浅色风' : '切换为暗黑黑金博物馆风'}
        >
          {isDark ? <Sun className="h-3.5 w-3.5 text-[#f3c969]" /> : <Moon className="h-3.5 w-3.5" />}
        </button>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={`flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium transition ${
            open ? 'bg-[#8b6c48] text-white' : btnHover
          }`}
          title="显示/隐藏地图图层"
        >
          <Layers className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">图层</span>
        </button>
      </div>

      {open && (
        <div
          className={`w-56 rounded-xl border p-3 shadow-[0_10px_30px_rgba(0,0,0,0.22)] backdrop-blur-md ${
            isDark
              ? 'border-[#d4a853]/30 bg-[#171c22]/96 text-[#efe6d2]'
              : 'border-[#8b6c48]/30 bg-[#faf6ec]/96 text-[#2c241b]'
          }`}
        >
          <div className="mb-2 text-[11px] font-semibold tracking-wider opacity-70">
            图层与标记筛选
          </div>
          <div className="grid grid-cols-1 gap-1">
            {LAYER_ITEMS.map(({ key, label, color, Icon }) => {
              const active = layers[key];
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onToggleLayer(key)}
                  className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition ${
                    active
                      ? isDark
                        ? 'bg-white/10 font-medium text-[#faf6ec]'
                        : 'bg-[#efe6d2]/80 font-medium text-[#2c241b]'
                      : 'opacity-55 hover:bg-current/5'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5" style={{ color: active ? color : '#9ca3af' }} />
                    {label}
                  </span>
                  <span
                    className={`h-2.5 w-2.5 rounded-full border transition ${
                      active ? 'border-transparent' : 'border-current/40 bg-transparent'
                    }`}
                    style={active ? { backgroundColor: color } : undefined}
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
