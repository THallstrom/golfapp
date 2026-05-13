import { GpsPos } from './types';

// --- Distance calculation ---
export function calcDistance(a: GpsPos, b: GpsPos): number {
  const R = 6371000;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

// --- Distance formatting ---
export function metersToYards(m: number): string {
  if (typeof m !== 'number' || isNaN(m)) {
    return '—';
  }
  return `${Math.round(m)}m / ${Math.round(m * 1.094)}y`;
}

export function formatMeters(m: number): string {
  if (typeof m !== 'number' || isNaN(m)) {
    return '—';
  }
  return `${Math.round(m)} m`;
}