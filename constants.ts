import { Club, Direction, Curve, SwingPower } from './types';

// --- Club and option lists ---
export const CLUBS: Club[] = [
  'Driver', 'Trä-3', 'Trä-5', 'Hybrid',
  'Järn-4', 'Järn-5', 'Järn-6', 'Järn-7', 'Järn-8', 'Järn-9',
  'Pitch', '50 grader', 'Sandwedge', '56 grader', '60 grader', 'Putter'
];

export const DIRECTIONS: Direction[] = ['vänster', 'rakt', 'höger'];

export const CURVES: { value: Curve; label: string; arrow: string; desc: string }[] = [
  { value: 'hook',     label: 'Hook',     arrow: '↙↙', desc: 'Kraftig vänster' },
  { value: 'draw',     label: 'Draw',     arrow: '↖',  desc: 'Lätt vänster'   },
  { value: 'straight', label: 'Straight', arrow: '↑',  desc: 'Rak bana'       },
  { value: 'fade',     label: 'Fade',     arrow: '↗',  desc: 'Lätt höger'     },
  { value: 'slice',    label: 'Slice',    arrow: '↘↘', desc: 'Kraftig höger'  },
];

export const WEDGES = new Set<Club>(['Pitch', 'Sandwedge', '50 grader', '56 grader', '60 grader']);

export const CLUB_GROUPS: { label: string; clubs: Club[] }[] = [
  { label: 'Trä & Hybrid', clubs: ['Driver', 'Trä-3', 'Trä-5', 'Hybrid'] },
  { label: 'Järn',         clubs: ['Järn-4', 'Järn-5', 'Järn-6', 'Järn-7', 'Järn-8', 'Järn-9'] },
  { label: 'Wedge',        clubs: ['Pitch', '50 grader', 'Sandwedge', '56 grader', '60 grader'] },
  { label: 'Putter',       clubs: ['Putter'] },
];

const WOODS = new Set<Club>(['Driver', 'Trä-3', 'Trä-5', 'Hybrid']);
const IRONS = new Set<Club>(['Järn-4', 'Järn-5', 'Järn-6', 'Järn-7', 'Järn-8', 'Järn-9']);

export function getClubColor(club: Club): { border: string; text: string } {
  if (WOODS.has(club))  return { border: '#2c5282', text: '#2c5282' };
  if (IRONS.has(club))  return { border: '#1a5c2e', text: '#1a5c2e' };
  if (WEDGES.has(club)) return { border: '#b45309', text: '#b45309' };
  return { border: '#4a5568', text: '#4a5568' }; // Putter
}

export const SWING_POWERS: SwingPower[] = ['20%', '40%', '60%', '80%', '100%'];

// --- Storage ---
export const STORAGE_KEY = 'golf_shots_v1';