import fs from 'node:fs';
import path from 'node:path';

/**
 * CHGIS (China Historical Geographic Information System, Harvard & Fudan) integration helper.
 *
 * Usage:
 * 1. Download CHGIS v6 benchmark/time-series Shapefiles from:
 *    https://dataverse.harvard.edu/dataverse/chgis_v6
 * 2. Convert Shapefile to GeoJSON (e.g. via QGIS or `ogr2ogr -f GeoJSON chgis_1820.geojson v6_1820_prov_pgn_utf.shp`)
 * 3. Place the converted GeoJSON into `data-raw/chgis/` and run:
 *    node scripts/import-chgis.mjs data-raw/chgis/chgis_1820.geojson public/data/borders/world_1783.geojson "Qing Empire"
 *
 * This replaces the coarse China polygon(s) in a world border slice with authoritative CHGIS geometry
 * while keeping the rest of the world intact.
 */

const [, , chgisPath, targetWorldPath, targetPolityName] = process.argv;

if (!chgisPath || !targetWorldPath || !targetPolityName) {
  console.log(
    'Usage: node scripts/import-chgis.mjs <chgis.geojson> <target-world.geojson> <PolityName>'
  );
  console.log(
    'Example: node scripts/import-chgis.mjs data-raw/chgis/v6_1820_prov.geojson public/data/borders/world_1783.geojson "Qing Empire"'
  );
  process.exit(0);
}

const chgisData = JSON.parse(fs.readFileSync(path.resolve(chgisPath), 'utf8'));
const worldData = JSON.parse(fs.readFileSync(path.resolve(targetWorldPath), 'utf8'));

// Remove old coarse polygons matching targetPolityName
const filteredWorld = (worldData.features || []).filter(
  (f) => String(f.properties?.NAME || '').toLowerCase() !== targetPolityName.toLowerCase()
);

// Convert CHGIS features into normalized polity features
const chgisFeatures = (chgisData.features || [])
  .filter((f) => f && f.geometry)
  .map((f) => ({
    type: 'Feature',
    properties: {
      NAME: targetPolityName,
      CHGIS_NAME_CH: f.properties?.NAME_CH || f.properties?.NAME_FT || '',
      SOURCE: 'CHGIS v6 (Harvard & Fudan)',
    },
    geometry: f.geometry,
  }));

const merged = {
  type: 'FeatureCollection',
  features: [...filteredWorld, ...chgisFeatures],
};

fs.writeFileSync(path.resolve(targetWorldPath), JSON.stringify(merged));
console.log(
  `Merged ${chgisFeatures.length} authoritative CHGIS features into ${targetWorldPath} as "${targetPolityName}".`
);
