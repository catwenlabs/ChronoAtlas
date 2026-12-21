export type RegionKey =
  | 'china'
  | 'east_asia'
  | 'steppe'
  | 'middle_east'
  | 'europe'
  | 'south_asia'
  | 'southeast_asia'
  | 'africa'
  | 'americas'
  | 'other';

export interface DataSourceRef {
  title: string;
  note?: string;
  url?: string;
}

export interface Epoch {
  year: number;
  range: [number, number];
  label: string;
  dynastyShort: string;
  title: string;
  chinaSummary: string;
  worldSummary: string;
  borderFile: string;
  featuredPolities: string[];
  defaultCenter?: [number, number];
  defaultZoom?: number;
  sources?: DataSourceRef[];
}

export interface Polity {
  id: string;
  matchNames: string[];
  nameZh: string;
  nameEn: string;
  region: RegionKey;
  color: string;
  startYear: number;
  endYear: number;
  capital?: {
    name: string;
    coords: [number, number];
  };
  summary: string;
  tags?: string[];
  sources?: DataSourceRef[];
}

export type EventCategory = 'war' | 'politics' | 'culture' | 'capital' | 'exploration';

export interface HistoricalEvent {
  id: string;
  nameZh: string;
  nameEn?: string;
  category: EventCategory;
  startYear: number;
  endYear: number;
  coords: [number, number];
  locationName: string;
  importance: 1 | 2 | 3 | 4 | 5;
  summary: string;
  polityIds?: string[];
  isChinaFocus?: boolean;
  sources?: DataSourceRef[];
}

export type RouteCategory = 'trade' | 'military' | 'exploration' | 'migration';

export interface HistoricalRoute {
  id: string;
  nameZh: string;
  category: RouteCategory;
  startYear: number;
  endYear: number;
  color: string;
  dashed?: boolean;
  coordinates: [number, number][][];
  waypoints?: {
    name: string;
    coords: [number, number];
  }[];
  summary: string;
  polityIds?: string[];
  sources?: DataSourceRef[];
}

export type ThemeMode = 'parchment' | 'dark';

export interface LayerVisibility {
  borders: boolean;
  labels: boolean;
  places: boolean;
  subdivisions: boolean;
  waterways: boolean;
  war: boolean;
  politics: boolean;
  culture: boolean;
  capital: boolean;
  exploration: boolean;
  routes: boolean;
}

export type SelectedItem =
  | { type: 'polity'; polity: Polity; rawName?: string; coords?: [number, number] }
  | { type: 'event'; event: HistoricalEvent }
  | { type: 'route'; route: HistoricalRoute };
