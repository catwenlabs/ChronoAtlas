import fs from 'node:fs';
import path from 'node:path';

/**
 * CHGIS v6 Time Series Points CSV/GeoJSON converter.
 *
 * Download `v6_time_series_pts_utf.csv` (or GeoJSON converted from Shapefile) from:
 *   https://dataverse.harvard.edu/dataverse/chgis_v6
 *
 * Usage:
 *   node scripts/import-chgis-points.mjs data-raw/chgis/v6_time_series_pts.geojson public/data/chgis_places.geojson
 *
 * Produces a compact GeoJSON with:
 *   { nameZh, modernName, type, startYear, endYear }
 * ready to be loaded as a zoom-aware historical place layer.
 */

const [, , inputPath, outputPath] = process.argv;

if (!inputPath || !outputPath) {
  console.log('Usage: node scripts/import-chgis-points.mjs <chgis-pts.geojson> <output.geojson>');
  process.exit(0);
}

const raw = JSON.parse(fs.readFileSync(path.resolve(inputPath), 'utf8'));

const features = (raw.features || [])
  .filter((f) => f && f.geometry && f.geometry.type === 'Point')
  .map((f) => {
    const p = f.properties || {};
    const startYear = Number(p.BEG_YR ?? p.beg_yr ?? -221);
    const endYear = Number(p.END_YR ?? p.end_yr ?? 1911);
    const [lng, lat] = f.geometry.coordinates;
    return {
      type: 'Feature',
      properties: {
        nameZh: p.NAME_CH || p.NAME_FT || p.name_ch || '',
        type: p.TYPE_CH || p.type_ch || '',
        startYear: Number.isFinite(startYear) ? startYear : -221,
        endYear: Number.isFinite(endYear) ? endYear : 1911,
      },
      geometry: {
        type: 'Point',
        coordinates: [Math.round(lng * 100) / 100, Math.round(lat * 100) / 100],
      },
    };
  })
  .filter((f) => f.properties.nameZh);

fs.writeFileSync(
  path.resolve(outputPath),
  JSON.stringify({ type: 'FeatureCollection', features })
);
console.log(`Converted ${features.length} CHGIS historical place points -> ${outputPath}`);
