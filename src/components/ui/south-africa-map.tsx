'use client';

import zaData from '@root/za.json';

interface GeoFeature {
  type: string;
  geometry: {
    type: string;
    coordinates: number[][][];
  };
  properties: {
    name: string;
  };
}

interface GeoCollection {
  type: string;
  features: GeoFeature[];
}

const SOUTH_AFRICA_DATA = zaData as GeoCollection;

function coordsToPath(coords: number[][][]): string {
  return coords.map((ring) => {
    const points = ring.map(([lng, lat]) => {
      return `${lng} ${lat}`;
    }).join(' L ');
    return `M ${points} Z`;
  }).join(' ');
}

function transformCoords(path: string, viewBox: { minX: number; minY: number; maxX: number; maxY: number; width: number; height: number }): string {
  const scaleX = 100 / (viewBox.maxX - viewBox.minX);
  const scaleY = 100 / (viewBox.maxY - viewBox.minY);
  const scale = Math.min(scaleX, scaleY);

  return path.replace(/([-\d.]+)\s+([-\d.]+)/g, (_, x, y) => {
    const newX = ((parseFloat(x) - viewBox.minX) * scale).toFixed(2);
    const newY = (100 - ((parseFloat(y) - viewBox.minY) * scale)).toFixed(2);
    return `${newX} ${newY}`;
  });
}

export function SouthAfricaMap() {
  const features = SOUTH_AFRICA_DATA.features;

  const allCoords: number[] = [];
  features.forEach((feature) => {
    feature.geometry.coordinates.forEach((ring) => {
      ring.forEach(([lng, lat]) => {
        allCoords.push(lng, lat);
      });
    });
  });

  const minX = Math.min(...allCoords.filter((_, i) => i % 2 === 0));
  const maxX = Math.max(...allCoords.filter((_, i) => i % 2 === 0));
  const minY = Math.min(...allCoords.filter((_, i) => i % 2 === 1));
  const maxY = Math.max(...allCoords.filter((_, i) => i % 2 === 1));



  return (
    <section className="w-full py-16 bg-black">
      <div className="container mx-auto px-6">
        <svg
          viewBox="0 0 120 120"
          className="w-full max-w-2xl mx-auto"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="provinceGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#dc2626" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#991b1b" stopOpacity="0.05" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="1" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {features.map((feature) => {
            const rawPath = coordsToPath(feature.geometry.coordinates);
            const path = transformCoords(rawPath, { minX, minY, maxX, maxY, width: maxX - minX, height: maxY - minY });

            return (
              <path
                key={feature.properties.name}
                d={path}
                fill="url(#provinceGradient)"
                stroke="#dc2626"
                strokeWidth="0.5"
                filter="url(#glow)"
              />
            );
          })}
        </svg>
      </div>
    </section>
  );
}
