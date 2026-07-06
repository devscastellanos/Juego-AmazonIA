import type { CardType } from './card';

export type PlayerId = string;

export interface Player {
  id: PlayerId;
  name: string;
  hp?: number;
  resources?: Record<string, number>;
}

export interface Resources {
  budget: number;
  population: number;
  territory: number;
  biodiversity: number;
  politicalSupport: number;
}

export type ZoneId = 'industry' | 'population' | 'territory' | 'ecosystems' | 'action' | 'hand' | 'deck' | 'discard';

export interface BoardState {
  zones: Record<ZoneId, string[]>; // arrays of card IDs
}

export interface DeckState {
  drawPile: string[]; // card IDs
  discardPile: string[];
}

export interface Mission {
  id: string;
  title: string;
  description?: string;
  progress: number;
  target: number;
}

export type Phase = 'setup' | 'action' | 'resolution' | 'end';

export interface TurnState {
  turnNumber: number;
  phase: Phase;
  currentPlayerId?: PlayerId;
  maxTurns?: number;
}

export interface GameEvent {
  id: string;
  title: string;
  description?: string;
  remainingTurns?: number;
}

export interface DiscardState {
  discarded: string[]; // card IDs
}

export interface DraggedCardState {
  cardId: string | null;
  fromZone?: ZoneId | null;
}

export interface SelectedCardState {
  cardId: string | null;
}

export { CardType };
