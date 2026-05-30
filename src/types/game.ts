export type GamePhase = 'idle' | 'running' | 'encounter' | 'fighting' | 'reward' | 'gameover';

export interface RewardEntity {
  id: string;
  x: number;      // 0 to 100 representing horizontal percentage of track width
  y: number;      // vertical lane position percentage (e.g. 30, 50, 70)
  collected: boolean;
  value: number;
}

export interface EnemyEntity {
  id: string;
  x: number;      // horizontal position percentage
  y: number;      // vertical lane position
  hp: number;
  maxHp: number;
  speed: number;
}

export interface GameState {
  phase: GamePhase;
  score: number;
  distance: number;
  gems: number;
  energy: number;
  playerHp: number;
  enemyHp: number | null;
  enemyMaxHp: number | null;
  combo: number;
  isBlocking: boolean;
  currentGesture: 'NONE' | 'PUNCH' | 'SWIPE' | 'BLOCK';
  rewards: RewardEntity[];
  enemies: EnemyEntity[];
}

export type GameAction =
  | { type: 'START_GAME' }
  | { type: 'TICK'; payload: { deltaDistance: number; speedMultiplier: number } }
  | { type: 'SPAWN_REWARD' }
  | { type: 'SPAWN_ENEMY' }
  | { type: 'COLLECT_REWARD'; payload: { id: string } }
  | { type: 'COLLIDE_ENEMY'; payload: { id: string } }
  | { type: 'START_FIGHT' }
  | { type: 'PLAYER_ATTACK'; payload: { type: 'PUNCH' | 'SWIPE'; damage: number } }
  | { type: 'PLAYER_BLOCK'; payload: { active: boolean } }
  | { type: 'ENEMY_ATTACK'; payload: { damage: number } }
  | { type: 'SET_GESTURE'; payload: { gesture: 'NONE' | 'PUNCH' | 'SWIPE' | 'BLOCK' } }
  | { type: 'DEFEAT_ENEMY' }
  | { type: 'CLAIM_REWARD'; payload: { scoreBonus: number; gemsBonus: number; hpBonus: number } }
  | { type: 'KILL_RUNNER_ENEMY'; payload: { id: string; scoreBonus: number } }
  | { type: 'DEFLECT_RUNNER_ENEMY'; payload: { id: string; scoreBonus: number } }
  | { type: 'RESET_GAME' }
  | { type: 'GAME_OVER' };
