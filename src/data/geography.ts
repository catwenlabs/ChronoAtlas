export interface GeoFeatureLabel {
  id: string;
  nameZh: string;
  kind: 'sea' | 'mountain' | 'desert' | 'region' | 'river';
  coords: [number, number];
  minZoom: number;
}

/**
 * Invariant natural geography labels (seas, plateaus, deserts, rivers, corridors)
 * giving the vintage map immediate spatial context without modern borders.
 */
export const GEO_LABELS: GeoFeatureLabel[] = [
  // Seas & Oceans
  { id: 'sea_bohai', nameZh: '渤海', kind: 'sea', coords: [119.8, 38.6], minZoom: 3.4 },
  { id: 'sea_yellow', nameZh: '黄海', kind: 'sea', coords: [123.5, 34.8], minZoom: 3.0 },
  { id: 'sea_east_china', nameZh: '东海', kind: 'sea', coords: [125.0, 28.5], minZoom: 2.5 },
  { id: 'sea_south_china', nameZh: '南海', kind: 'sea', coords: [114.5, 14.5], minZoom: 2.0 },
  { id: 'sea_japan', nameZh: '日本海', kind: 'sea', coords: [135.0, 40.0], minZoom: 2.6 },
  { id: 'sea_indian', nameZh: '印度洋', kind: 'sea', coords: [78.0, 4.0], minZoom: 1.5 },
  { id: 'sea_arabian', nameZh: '阿拉伯海', kind: 'sea', coords: [64.0, 15.5], minZoom: 2.2 },
  { id: 'sea_bay_bengal', nameZh: '孟加拉湾', kind: 'sea', coords: [88.5, 14.5], minZoom: 2.5 },
  { id: 'sea_med', nameZh: '地中海', kind: 'sea', coords: [18.0, 35.0], minZoom: 1.8 },
  { id: 'sea_black', nameZh: '黑海', kind: 'sea', coords: [34.5, 43.2], minZoom: 2.8 },
  { id: 'sea_caspian', nameZh: '里海', kind: 'sea', coords: [51.0, 42.0], minZoom: 2.6 },
  { id: 'sea_persian', nameZh: '波斯湾', kind: 'sea', coords: [51.8, 26.8], minZoom: 3.0 },
  { id: 'sea_pacific', nameZh: '太平洋', kind: 'sea', coords: [148.0, 24.0], minZoom: 1.4 },

  // Major Chinese & Asian Mountains / Plateaus / Deserts
  { id: 'geo_tibet', nameZh: '青藏高原', kind: 'mountain', coords: [88.5, 32.5], minZoom: 2.4 },
  { id: 'geo_himalaya', nameZh: '喜马拉雅山脉', kind: 'mountain', coords: [85.0, 28.2], minZoom: 3.2 },
  { id: 'geo_tianshan', nameZh: '天山山脉', kind: 'mountain', coords: [83.5, 43.3], minZoom: 3.2 },
  { id: 'geo_pamir', nameZh: '葱岭（帕米尔）', kind: 'mountain', coords: [73.5, 38.5], minZoom: 3.4 },
  { id: 'geo_qinling', nameZh: '秦岭', kind: 'mountain', coords: [108.0, 33.8], minZoom: 4.2 },
  { id: 'geo_taklamakan', nameZh: '塔克拉玛干大漠', kind: 'desert', coords: [83.0, 39.2], minZoom: 3.0 },
  { id: 'geo_gobi', nameZh: '漠北 · 戈壁草原', kind: 'desert', coords: [105.0, 44.2], minZoom: 2.6 },
  { id: 'geo_hexi', nameZh: '河西走廊', kind: 'region', coords: [100.2, 39.2], minZoom: 3.6 },
  { id: 'geo_guanzhong', nameZh: '关中平原', kind: 'region', coords: [108.4, 34.6], minZoom: 4.5 },
  { id: 'geo_zhongyuan', nameZh: '中原', kind: 'region', coords: [114.0, 34.4], minZoom: 3.6 },
  { id: 'geo_jiangnan', nameZh: '江南', kind: 'region', coords: [119.5, 30.8], minZoom: 3.8 },
  { id: 'geo_lingnan', nameZh: '岭南', kind: 'region', coords: [111.5, 23.8], minZoom: 3.8 },
  { id: 'geo_bashu', nameZh: '巴蜀盆地', kind: 'region', coords: [105.5, 30.6], minZoom: 3.8 },
  { id: 'geo_liaodong', nameZh: '辽东', kind: 'region', coords: [123.5, 41.2], minZoom: 4.0 },
  { id: 'geo_mobei', nameZh: '蒙古高原', kind: 'region', coords: [104.0, 47.5], minZoom: 2.5 },

  // Major Rivers
  { id: 'riv_yellow', nameZh: '黄河', kind: 'river', coords: [110.5, 37.8], minZoom: 3.2 },
  { id: 'riv_yangtze', nameZh: '长江', kind: 'river', coords: [112.0, 30.2], minZoom: 3.2 },
  { id: 'riv_huai', nameZh: '淮河', kind: 'river', coords: [116.8, 32.8], minZoom: 4.4 },
  { id: 'riv_pearl', nameZh: '珠江', kind: 'river', coords: [112.2, 23.1], minZoom: 4.2 },
  { id: 'riv_tarim', nameZh: '塔里木河', kind: 'river', coords: [84.0, 41.1], minZoom: 4.2 },
  { id: 'riv_ganges', nameZh: '恒河', kind: 'river', coords: [82.0, 25.8], minZoom: 3.2 },
  { id: 'riv_nile', nameZh: '尼罗河', kind: 'river', coords: [31.5, 26.5], minZoom: 2.8 },
];

/**
 * Generate a lightweight vintage graticule (latitude/longitude grid every 15 degrees)
 */
export function buildGraticuleGeoJSON() {
  const features: {
    type: 'Feature';
    properties: { label: string };
    geometry: { type: 'LineString'; coordinates: [number, number][] };
  }[] = [];

  // Parallels (latitude)
  for (let lat = -60; lat <= 75; lat += 15) {
    const coords: [number, number][] = [];
    for (let lng = -180; lng <= 180; lng += 10) {
      coords.push([lng, lat]);
    }
    features.push({
      type: 'Feature',
      properties: { label: `${lat}°` },
      geometry: { type: 'LineString', coordinates: coords },
    });
  }

  // Meridians (longitude)
  for (let lng = -180; lng <= 180; lng += 15) {
    const coords: [number, number][] = [];
    for (let lat = -75; lat <= 80; lat += 10) {
      coords.push([lng, lat]);
    }
    features.push({
      type: 'Feature',
      properties: { label: `${lng}°` },
      geometry: { type: 'LineString', coordinates: coords },
    });
  }

  return {
    type: 'FeatureCollection' as const,
    features,
  };
}
