import type { Gender } from './domain/types';

/** Blu notte: testi, frecce e contorni che devono staccare sui pavimenti chiari. */
const INK = '#172033';

/** Colori del campo. Stanno qui, e non nel CSS, così l'immagine esportata è identica a quella a schermo. */
export interface CourtPalette {
  freeZone: string;
  court: string;
  /** Venature del legno; senza, il pavimento è in tinta unita. */
  grain?: string;
  line: string;
  /** Bordo scuro attorno alle linee bianche, dove il pavimento è troppo chiaro. */
  lineEdge?: string;
  zoneNumber: string;
  zoneNumberOpacity: number;
  /** Scritte sulla zona libera. */
  caption: string;
  /** Scritte direttamente sul campo. */
  courtText: string;
  pill: string;
  pillText: string;
  arrow: string;
  ok: string;
  fault: string;
  /** Contorno chiaro di scritte e collegamenti sul campo. */
  halo: string;
  ball: string;
  ballLine: string;
  /** Selezione e range del giocatore. */
  rangeFill: string;
  rangeStroke: string;
  focusRing: string;
}

const BASE = {
  court: '#E2783A',
  line: '#FFFFFF',
  zoneNumber: '#FFFFFF',
  zoneNumberOpacity: 0.34,
  courtText: INK,
  pill: INK,
  pillText: '#FFFFFF',
  arrow: INK,
  ok: '#13743F',
  fault: '#C8102E',
  halo: '#FFFFFF',
  ball: '#F5C518',
  ballLine: INK,
  rangeFill: '#FFFFFF',
  rangeStroke: INK,
  focusRing: '#FFFFFF',
};

export type FloorId = 'palazzetto' | 'verde' | 'parquet';

/** I pavimenti tra cui scegliere: come da regolamento, campo e zona libera hanno colori diversi e le linee sono bianche. */
export const FLOORS: Record<FloorId, { label: string; palette: CourtPalette }> = {
  palazzetto: { label: 'Arancio e blu', palette: { ...BASE, freeZone: '#2D5F8F', caption: '#F2F6FA' } },
  verde: { label: 'Arancio e verde', palette: { ...BASE, freeZone: '#2E6B50', caption: '#F1F7F3' } },
  parquet: {
    label: 'Parquet',
    palette: {
      ...BASE,
      court: '#E6BC86',
      grain: '#C9965C',
      freeZone: '#8F5F36',
      lineEdge: '#7A5130',
      zoneNumber: '#7A5130',
      zoneNumberOpacity: 0.3,
      caption: '#FFF7EC',
    },
  },
};

export const FLOOR_IDS: FloorId[] = ['palazzetto', 'verde', 'parquet'];
export const DEFAULT_FLOOR: FloorId = 'palazzetto';

export function courtPalette(floor: FloorId): CourtPalette {
  return (FLOORS[floor] ?? FLOORS.palazzetto).palette;
}

export interface BadgeStyle {
  fill: string;
  text: string;
  ring: string;
}

/** Un colore per famiglia di ruolo: si segue a colpo d'occhio dove va ognuno. */
export const ROLE_COLORS: Record<'P' | 'S' | 'C' | 'O' | 'L', BadgeStyle> = {
  P: { fill: '#F5C518', text: '#1B1400', ring: INK },
  S: { fill: '#FFFFFF', text: INK, ring: INK },
  C: { fill: '#14284F', text: '#FFFFFF', ring: '#FFFFFF' },
  O: { fill: '#5B3CC4', text: '#FFFFFF', ring: '#FFFFFF' },
  L: { fill: '#E0367F', text: '#FFFFFF', ring: '#FFFFFF' },
};

export const GENDER_COLORS: Record<Gender, BadgeStyle> = {
  M: { fill: '#1D3FA8', text: '#FFFFFF', ring: '#FFFFFF' },
  F: { fill: '#E0367F', text: '#FFFFFF', ring: '#FFFFFF' },
};

export const SETTER_RING = '#F5C518';

export const FONT_STACK = "'Archivo Variable', 'Arial Narrow', Arial, sans-serif";
