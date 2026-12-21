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
} from 'lucide-react';
import { LayerVisibility } from '../types/history';

interface LayerControlProps {
  layers: LayerVisibility;
  isGlobe: boolean;
  onToggleLayer: (key: keyof LayerVisibility) => void;
  onToggleGlobe: () => void;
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
  onToggleLayer,
  onToggleGlobe,
  onFocusChina,
  onFocusWorld,
}: LayerControlProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="pointer-events-auto fixed right-3 top-3 z-20 flex flex-col items-end gap-2 font-sans-ui sm:right-5 sm:top-4">
      <div className="flex items-center gap-1.5 rounded-xl border border-[#8b6c48]/30 bg-[#faf6ec]/92 p-1.5 shadow-[0_6px_24px_rgba(44,36,27,0.14)] backdrop-blur-md">
        <button
          type="button"
          onClick={onFocusChina}
          className="flex items-center gap-1 rounded-lg bg-[#b83b2a]/10 px-2.5 py-1.5 text-xs font-medium text-[#9a2e20] transition hover:bg-[#b83b2a]/20"
          title="聚焦中国与东亚"
        >
          <Compass className="h-3.5 w-3.5" />
          <span>聚焦中国</span>
        </button>

        <button
          type="button"
          onClick={onFocusWorld}
          className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#4a3a28] transition hover:bg-[#efe6d2]"
          title="查看欧亚与全球格局"
        >
          <span>全球视野</span>
        </button>

        <div className="h-4 w-px bg-[#8b6c48]/25" />

        <button
          type="button"
          onClick={onToggleGlobe}
          className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
            isGlobe
              ? 'bg-[#2c241b] text-[#faf6ec]'
              : 'text-[#4a3a28] hover:bg-[#efe6d2]'
          }`}
          title="切换 2D 平面 / 3D 地球"
        >
          <Globe className="h-3.5 w-3.5" />
          <span>{isGlobe ? '3D 地球' : '2D 平面'}</span>
        </button>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
            open
              ? 'bg-[#8b6c48] text-white'
              : 'text-[#4a3a28] hover:bg-[#efe6d2]'
          }`}
          title="显示/隐藏地图图层"
        >
          <Layers className="h-3.5 w-3.5" />
          <span>图层</span>
        </button>
      </div>

      {open && (
        <div className="w-56 rounded-xl border border-[#8b6c48]/30 bg-[#faf6ec]/95 p-3 shadow-[0_10px_30px_rgba(44,36,27,0.18)] backdrop-blur-md">
          <div className="mb-2 text-[11px] font-semibold tracking-wider text-[#7c5c3b]">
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
                      ? 'bg-[#efe6d2]/80 font-medium text-[#2c241b]'
                      : 'text-[#8b775e] hover:bg-[#efe6d2]/40'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5" style={{ color: active ? color : '#a89a84' }} />
                    {label}
                  </span>
                  <span
                    className={`h-2.5 w-2.5 rounded-full border transition ${
                      active ? 'border-transparent' : 'border-[#b6a489] bg-transparent'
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
