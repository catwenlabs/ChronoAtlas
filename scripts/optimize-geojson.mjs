import fs from 'node:fs';
import path from 'node:path';

/**
 * Lightweight Douglas-Peucker + coordinate precision reducer for GeoJSON.
 * Shrinks historical border & basemap GeoJSON files by ~65-80% with zero visual loss at map scales.
 */

function sqSegDist(p, p1, p2) {
  let x = p1[0];
  let y = p1[1];
  let dx = p2[0] - x;
  let dy = p2[1] - y;

  if (dx !== 0 || dy !== 0) {
    const t = ((p[0] - x) * dx + (p[1] - y) * dy) / (dx * dx + dy * dy);
    if (t > 1) {
      x = p2[0];
      y = p2[1];
    } else if (t > 0) {
      x += dx * t;
      y += dy * t;
    }
  }
  dx = p[0] - x;
  dy = p[1] - y;
  return dx * dx + dy * dy;
}

function simplifyDP(points, sqTolerance) {
  const len = points.length;
  if (len <= 4) return points;

  const markers = new Uint8Array(len);
  markers[0] = 1;
  markers[len - 1] = 1;

  const stack = [[0, len - 1]];
  while (stack.length > 0) {
    const [first, last] = stack.pop();
    let maxSqDist = 0;
    let index = -1;

    for (let i = first + 1; i < last; i++) {
      const sqDist = sqSegDist(points[i], points[first], points[last]);
      if (sqDist > maxSqDist) {
        index = i;
        maxSqDist = sqDist;
      }
    }

    if (maxSqDist > sqTolerance && index !== -1) {
      markers[index] = 1;
      stack.push([first, index], [index, last]);
    }
  }

  const out = [];
  for (let i = 0; i < len; i++) {
    if (markers[i]) out.push(points[i]);
  }
  return out;
}

function roundCoord(c, decimals = 2) {
  const f = 10 ** decimals;
  return [Math.round(c[0] * f) / f, Math.round(c[1] * f) / f];
}

function simplifyRing(ring, sqTol, decimals) {
  if (!Array.isArray(ring) || ring.length < 4) return ring;
  const simplified = simplifyDP(ring, sqTol).map((c) => roundCoord(c, decimals));
  if (simplified.length < 4) return ring.map((c) => roundCoord(c, decimals));
  // Ensure closed ring
  const first = simplified[0];
  const last = simplified[simplified.length - 1];
  if (first[0] !== last[0] || first[1] !== last[1]) {
    simplified.push([first[0], first[1]]);
  }
  return simplified;
}

function simplifyLine(line, sqTol, decimals) {
  if (!Array.isArray(line) || line.length < 2) return line;
  const simplified = simplifyDP(line, sqTol).map((c) => roundCoord(c, decimals));
  return simplified.length >= 2 ? simplified : line.map((c) => roundCoord(c, decimals));
}

function processGeometry(geom, sqTol, decimals) {
  if (!geom) return geom;
  switch (geom.type) {
    case 'Polygon':
      return {
        type: 'Polygon',
        coordinates: geom.coordinates.map((r) => simplifyRing(r, sqTol, decimals)),
      };
    case 'MultiPolygon':
      return {
        type: 'MultiPolygon',
        coordinates: geom.coordinates.map((poly) =>
          poly.map((r) => simplifyRing(r, sqTol, decimals))
        ),
      };
    case 'LineString':
      return {
        type: 'LineString',
        coordinates: simplifyLine(geom.coordinates, sqTol, decimals),
      };
    case 'MultiLineString':
      return {
        type: 'MultiLineString',
        coordinates: geom.coordinates.map((l) => simplifyLine(l, sqTol, decimals)),
      };
    default:
      return geom;
  }
}

function optimizeFile(filePath, { tolerance = 0.035, decimals = 2, keepProps = null }) {
  const beforeSize = fs.statSync(filePath).size;
  const raw = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const sqTol = tolerance * tolerance;

  const features = (raw.features || [])
    .filter((f) => f && f.geometry)
    .map((f) => {
      const props = {};
      if (keepProps && f.properties) {
        for (const k of keepProps) {
          if (f.properties[k] !== undefined && f.properties[k] !== null) {
            props[k] = f.properties[k];
          }
        }
      }
      return {
        type: 'Feature',
        properties: keepProps ? props : {},
        geometry: processGeometry(f.geometry, sqTol, decimals),
      };
    });

  const outStr = JSON.stringify({ type: 'FeatureCollection', features });
  fs.writeFileSync(filePath, outStr);
  const afterSize = Buffer.byteLength(outStr, 'utf8');
  const savedPct = (((beforeSize - afterSize) / beforeSize) * 100).toFixed(1);
  console.log(
    `${path.basename(filePath).padEnd(26)} ${(beforeSize / 1024).toFixed(0).padStart(5)}KB -> ${(afterSize / 1024).toFixed(0).padStart(4)}KB (-${savedPct}%)`
  );
}

// Optimize basemaps
const dataDir = path.resolve('public/data');
for (const base of ['ne_50m_land.geojson', 'ne_50m_lakes.geojson', 'ne_50m_rivers.geojson']) {
  const fp = path.join(dataDir, base);
  if (fs.existsSync(fp)) {
    optimizeFile(fp, { tolerance: 0.03, decimals: 2, keepProps: [] });
  }
}

// Optimize border slices (keep only NAME)
const bordersDir = path.join(dataDir, 'borders');
for (const file of fs.readdirSync(bordersDir)) {
  if (!file.endsWith('.geojson')) continue;
  optimizeFile(path.join(bordersDir, file), {
    tolerance: 0.035,
    decimals: 2,
    keepProps: ['NAME'],
  });
}
