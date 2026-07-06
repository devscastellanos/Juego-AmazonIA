import type { CardType } from '@/types/card';
import type {
  Player,
  PlayerId,
  Resources,
  BoardState,
  DeckState,
  Mission,
  TurnState,
  GameEvent,
} from '@/types/game';
import { RarityEnum } from '@/types/enums';

// Lightweight deep clone utility for immutable state transitions
function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

export interface EngineState {
  players: Player[];
  hands: Record<PlayerId, string[]>; // card IDs in hand
  resources: Record<PlayerId, Resources>;
  board: BoardState;
  deck: DeckState;
  missions: Mission[];
  turn: TurnState;
  events: GameEvent[];
  // history stack for undo
  history?: EngineState[];
}

export interface EngineOptions {
  maxHistory?: number;
}

export class GameEngine {
  private state: EngineState;
  private options: EngineOptions;

  constructor(initial: Partial<EngineState> = {}, options: EngineOptions = {}) {
    const defaultState: EngineState = {
      players: initial.players ?? [],
      hands: initial.hands ?? {},
      resources: initial.resources ?? {},
      board: initial.board ?? { zones: { industry: [], population: [], territory: [], ecosystems: [], action: [], hand: [], deck: [], discard: [] } },
      deck: initial.deck ?? { drawPile: [], discardPile: [] },
      missions: initial.missions ?? [],
      turn: initial.turn ?? { turnNumber: 1, phase: 'setup', currentPlayerId: initial.players?.[0]?.id, maxTurns: 20 },
      events: initial.events ?? [],
      history: [],
    };

    this.state = deepClone(defaultState);
    this.options = options;
  }

  // Get immutable snapshot
  getState(): EngineState {
    return deepClone(this.state);
  }

  // Push current state to history (internal)
  private pushHistory() {
    const hist = this.state.history ?? [];
    hist.push(deepClone({ ...this.state, history: [] } as EngineState));
    const max = this.options.maxHistory ?? 50;
    if (hist.length > max) hist.shift();
    this.state.history = hist;
  }

  // Undo last action
  undo(): boolean {
    const hist = this.state.history ?? [];
    if (hist.length === 0) return false;
    const prev = hist.pop()!;
    this.state = deepClone(prev);
    this.state.history = hist;
    return true;
  }

  // Turn management
  nextTurn(): void {
    this.pushHistory();
    const { players } = this.state;
    if (players.length === 0) return;
    const currentId = this.state.turn.currentPlayerId;
    const idx = players.findIndex((p) => p.id === currentId);
    const nextIdx = (idx + 1) % players.length;
    this.state.turn.turnNumber += (nextIdx === 0) ? 1 : 0; // increment turn number at round wrap
    this.state.turn.currentPlayerId = players[nextIdx].id;
    this.state.turn.phase = 'action';
  }

  // End current turn and optionally move to next
  endTurn(autoNext = true) {
    this.pushHistory();
    this.state.turn.phase = 'resolution';
    if (autoNext) this.nextTurn();
  }

  // Resource operations
  applyResourceChanges(playerId: PlayerId, changes: Partial<Resources>) {
    this.pushHistory();
    const res = this.state.resources[playerId] ?? { budget: 0, population: 0, territory: 0, biodiversity: 0, politicalSupport: 0 };
    const next: Resources = { ...res } as Resources;
    for (const k of Object.keys(changes) as Array<keyof Resources>) {
      const delta = (changes[k] as number) ?? 0;
      next[k] = (next[k] ?? 0) + delta;
    }
    this.state.resources[playerId] = next;
  }

  // Deck operations
  draw(playerId: PlayerId, count = 1): string[] {
    this.pushHistory();
    const drawn: string[] = [];
    for (let i = 0; i < count; i++) {
      if (this.state.deck.drawPile.length === 0) {
        // reshuffle discard into draw
        this.shuffleDiscardIntoDraw();
        if (this.state.deck.drawPile.length === 0) break; // nothing to draw
      }
      const id = this.state.deck.drawPile.pop()!;
      drawn.push(id);
      // add to player's hand
      const hand = this.state.hands[playerId] ?? [];
      this.state.hands[playerId] = [...hand, id];
    }
    return drawn;
  }

  discard(playerId: PlayerId, cardId: string) {
    this.pushHistory();
    // remove from hand if present
    const hand = this.state.hands[playerId] ?? [];
    this.state.hands[playerId] = hand.filter((c) => c !== cardId);
    this.state.deck.discardPile = [...this.state.deck.discardPile, cardId];
  }

  shuffleDiscardIntoDraw() {
    this.pushHistory();
    const { discardPile, drawPile } = this.state.deck;
    const combined = [...drawPile, ...discardPile];
    this.state.deck.discardPile = [];
    this.state.deck.drawPile = this.shuffleArray(combined);
  }

  shuffleArray<T>(arr: T[]): T[] {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Card effects resolver (simple engine parsing "+N key" or "-N key")
  // Accepts keys in English or Spanish (basic map)
  resolveCardEffects(card: CardType, ownerId?: PlayerId) {
    this.pushHistory();
    const effects = card.effects ?? [];
    for (const e of effects) {
      const parsed = this.parseEffectString(e);
      if (!parsed) continue;
      const { delta, key } = parsed;
      const mappedKey = this.mapResourceKey(key);
      if (!mappedKey) continue;
      // apply to owner or to global first player
      const pid = ownerId ?? this.state.turn.currentPlayerId ?? this.state.players[0]?.id;
      if (!pid) continue;
      this.applyResourceChanges(pid, { [mappedKey]: delta } as Partial<Resources>);
    }
  }

  // Very small parser to extract [+|-]N and key
  parseEffectString(effect: string): { delta: number; key: string } | null {
    // examples: "+2 presupuesto", "-1 deforestación", "+1 budget"
    const m = effect.match(/([+-]?\d+)\s*([\wáéíóúñ_\-]+)/i);
    if (!m) return null;
    const delta = parseInt(m[1], 10);
    const key = m[2].toLowerCase();
    return { delta, key };
  }

  mapResourceKey(key: string): keyof Resources | null {
    const map: Record<string, keyof Resources> = {
      presupuesto: 'budget',
      budget: 'budget',
      poblacion: 'population',
      poblaciOn: 'population',
      poblacion_: 'population',
      population: 'population',
      territorio: 'territory',
      territory: 'territory',
      biodiversidad: 'biodiversity',
      biodiversity: 'biodiversity',
      'apoyo': 'politicalSupport',
      'apoyopolitico': 'politicalSupport',
      'apoyo_politico': 'politicalSupport',
      'apoyo-político': 'politicalSupport',
      'apoyo-politico': 'politicalSupport',
      'politicalsupport': 'politicalSupport',
      'political_support': 'politicalSupport',
    };
    const clean = key.replace(/[^a-z0-9]/gi, '').toLowerCase();
    return map[clean] ?? null;
  }

  // History logging
  addEvent(ev: GameEvent) {
    this.pushHistory();
    this.state.events = [...this.state.events, ev];
  }

  // Utilities
  seedDeck(cardIds: string[]) {
    this.pushHistory();
    this.state.deck.drawPile = this.shuffleArray([...cardIds]);
    this.state.deck.discardPile = [];
  }

  // Count helpers
  deckCount() {
    return this.state.deck.drawPile.length;
  }

  discardCount() {
    return this.state.deck.discardPile.length;
  }

}

export default GameEngine;
