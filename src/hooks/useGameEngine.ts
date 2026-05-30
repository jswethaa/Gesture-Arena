import { useReducer, useEffect, useRef } from 'react';
import type { GameState, GameAction, RewardEntity, EnemyEntity } from '../types/game';

const INITIAL_STATE: GameState = {
  phase: 'idle',
  score: 0,
  distance: 0,
  gems: 0,
  energy: 100,
  playerHp: 100,
  enemyHp: null,
  enemyMaxHp: null,
  combo: 0,
  isBlocking: false,
  currentGesture: 'NONE',
  rewards: [],
  enemies: []
};

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START_GAME':
      return {
        ...INITIAL_STATE,
        phase: 'running'
      };

    case 'TICK': {
      if (state.phase !== 'running') return state;

      const delta = action.payload.deltaDistance;
      const multiplier = action.payload.speedMultiplier;
      const speed = 0.55 * multiplier;

      // Update positions of rewards and enemies (moving right to left)
      const updatedRewards = state.rewards
        .map(r => ({ ...r, x: r.x - speed }))
        .filter(r => r.x > -5); // remove out of bounds

      const updatedEnemies = state.enemies
        .map(e => ({ ...e, x: e.x - speed }))
        .filter(e => e.x > -5);

      return {
        ...state,
        distance: state.distance + delta * multiplier,
        rewards: updatedRewards,
        enemies: updatedEnemies
      };
    }

    case 'SPAWN_REWARD': {
      if (state.phase !== 'running') return state;
      const newReward: RewardEntity = {
        id: `reward-${Date.now()}-${Math.random()}`,
        x: 100, // Spawn at far right
        y: [30, 50, 70][Math.floor(Math.random() * 3)], // 3 lanes
        collected: false,
        value: 10
      };
      return {
        ...state,
        rewards: [...state.rewards, newReward]
      };
    }

    case 'SPAWN_ENEMY': {
      if (state.phase !== 'running' || state.enemies.length > 0) return state;
      const newEnemy: EnemyEntity = {
        id: `enemy-${Date.now()}-${Math.random()}`,
        x: 100,
        y: 50, // default center fight lane
        hp: 60,
        maxHp: 60,
        speed: 0.35
      };
      return {
        ...state,
        enemies: [...state.enemies, newEnemy]
      };
    }

    case 'COLLECT_REWARD': {
      const targetId = action.payload.id;
      const reward = state.rewards.find(r => r.id === targetId);
      if (!reward || reward.collected) return state;

      return {
        ...state,
        score: state.score + reward.value * (1 + Math.floor(state.combo / 5)),
        gems: state.gems + 1,
        energy: Math.min(100, state.energy + 5),
        rewards: state.rewards.map(r => r.id === targetId ? { ...r, collected: true } : r)
      };
    }

    case 'COLLIDE_ENEMY':
      return {
        ...state,
        phase: 'encounter',
        enemies: [] // clear runner enemy
      };

    case 'START_FIGHT':
      return {
        ...state,
        phase: 'fighting',
        enemyHp: 60,
        enemyMaxHp: 60,
        combo: 0,
        isBlocking: false
      };

    case 'PLAYER_ATTACK': {
      if (state.phase !== 'fighting' || state.enemyHp === null) return state;
      const damage = action.payload.damage;
      const newEnemyHp = Math.max(0, state.enemyHp - damage);

      if (newEnemyHp <= 0) {
        return {
          ...state,
          enemyHp: 0,
          combo: state.combo + 1,
          phase: 'reward'
        };
      }

      return {
        ...state,
        enemyHp: newEnemyHp,
        combo: state.combo + 1
      };
    }

    case 'PLAYER_BLOCK':
      return {
        ...state,
        isBlocking: action.payload.active,
        currentGesture: action.payload.active ? 'BLOCK' : state.currentGesture
      };

    case 'ENEMY_ATTACK': {
      if (state.phase !== 'fighting') return state;
      const rawDamage = action.payload.damage;
      // If player is blocking, absorb 80% damage
      const finalDamage = state.isBlocking ? Math.floor(rawDamage * 0.2) : rawDamage;
      const newPlayerHp = Math.max(0, state.playerHp - finalDamage);

      if (newPlayerHp <= 0) {
        return {
          ...state,
          playerHp: 0,
          phase: 'gameover'
        };
      }

      return {
        ...state,
        playerHp: newPlayerHp,
        isBlocking: false // consume block on attack hit
      };
    }

    case 'SET_GESTURE':
      return {
        ...state,
        currentGesture: action.payload.gesture
      };

    case 'CLAIM_REWARD':
      return {
        ...state,
        phase: 'running',
        score: state.score + action.payload.scoreBonus,
        gems: state.gems + action.payload.gemsBonus,
        playerHp: Math.min(100, state.playerHp + action.payload.hpBonus),
        enemyHp: null,
        enemyMaxHp: null,
        rewards: [], // clean slate
        enemies: []
      };

    case 'KILL_RUNNER_ENEMY': {
      const targetId = action.payload.id;
      return {
        ...state,
        score: state.score + action.payload.scoreBonus,
        enemies: state.enemies.filter(e => e.id !== targetId)
      };
    }

    case 'DEFLECT_RUNNER_ENEMY': {
      const targetId = action.payload.id;
      return {
        ...state,
        score: state.score + action.payload.scoreBonus,
        enemies: state.enemies.filter(e => e.id !== targetId)
      };
    }

    case 'RESET_GAME':
      return {
        ...INITIAL_STATE,
        phase: 'running'
      };

    case 'GAME_OVER':
      return {
        ...state,
        phase: 'gameover'
      };

    default:
      return state;
  }
}

export function useGameEngine() {
  const [state, dispatch] = useReducer(gameReducer, INITIAL_STATE);
  const runnerFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  // Auto-running Tick Update Loop
  useEffect(() => {
    if (state.phase !== 'running') {
      if (runnerFrameRef.current) {
        cancelAnimationFrame(runnerFrameRef.current);
        runnerFrameRef.current = null;
      }
      return;
    }

    const updateLoop = (timestamp: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const delta = (timestamp - lastTimeRef.current) / 1000;
      lastTimeRef.current = timestamp;

      // Distance runs continuously. Speed multipliers can scale with time/difficulty
      const speedMultiplier = 1 + (state.distance / 500) * 0.1;
      dispatch({ type: 'TICK', payload: { deltaDistance: delta * 15, speedMultiplier } });

      runnerFrameRef.current = requestAnimationFrame(updateLoop);
    };

    lastTimeRef.current = 0;
    runnerFrameRef.current = requestAnimationFrame(updateLoop);

    return () => {
      if (runnerFrameRef.current) {
        cancelAnimationFrame(runnerFrameRef.current);
      }
    };
  }, [state.phase, state.distance]);

  // Periodic Spawning Loops during running phase
  useEffect(() => {
    if (state.phase !== 'running') return;

    // Spawn point collectibles every 1.8 seconds
    const rewardSpawner = setInterval(() => {
      dispatch({ type: 'SPAWN_REWARD' });
    }, 1800);

    // Spawn runner enemy obstacles every 9 seconds
    const enemySpawner = setInterval(() => {
      dispatch({ type: 'SPAWN_ENEMY' });
    }, 9000);

    return () => {
      clearInterval(rewardSpawner);
      clearInterval(enemySpawner);
    };
  }, [state.phase]);

  // Real-time Collision Detections
  useEffect(() => {
    if (state.phase !== 'running') return;

    const PLAYER_X = 15; // Player visually fixed at X% position
    const COLLISION_THRESHOLD = 5;

    // 1. Check reward overlaps
    state.rewards.forEach(reward => {
      if (!reward.collected && Math.abs(reward.x - PLAYER_X) < COLLISION_THRESHOLD) {
        dispatch({ type: 'COLLECT_REWARD', payload: { id: reward.id } });
      }
    });

    // 2. Check enemy contact
    state.enemies.forEach(enemy => {
      if (enemy.x <= PLAYER_X + 2) {
        if (state.currentGesture === 'BLOCK') {
          dispatch({ type: 'DEFLECT_RUNNER_ENEMY', payload: { id: enemy.id, scoreBonus: 100 } });
        } else {
          dispatch({ type: 'COLLIDE_ENEMY', payload: { id: enemy.id } });
        }
      }
    });
  }, [state.phase, state.rewards, state.enemies]);

  // Encounter delay timer
  useEffect(() => {
    if (state.phase !== 'encounter') return;

    const timer = setTimeout(() => {
      dispatch({ type: 'START_FIGHT' });
    }, 1500);

    return () => clearTimeout(timer);
  }, [state.phase]);

  // AI Combat Loop (Enemy attacks periodically during battle)
  useEffect(() => {
    if (state.phase !== 'fighting') return;

    const botAttackTimer = setInterval(() => {
      // Enemy deals 15 damage
      dispatch({ type: 'ENEMY_ATTACK', payload: { damage: 15 } });
    }, 1600);

    return () => clearInterval(botAttackTimer);
  }, [state.phase]);

  // Combat Handlers
  const handleAttack = (type: 'PUNCH' | 'SWIPE') => {
    if (state.phase !== 'fighting') return;
    const damage = type === 'PUNCH' ? 10 : 15;
    dispatch({ type: 'PLAYER_ATTACK', payload: { type, damage } });
  };

  const handleBlock = (active: boolean) => {
    if (state.phase !== 'fighting') return;
    dispatch({ type: 'PLAYER_BLOCK', payload: { active } });
  };

  const setGesture = (gesture: 'NONE' | 'PUNCH' | 'SWIPE' | 'BLOCK') => {
    dispatch({ type: 'SET_GESTURE', payload: { gesture } });
    
    // Automatically execute fight commands if gesture detected during combat
    if (state.phase === 'fighting') {
      if (gesture === 'PUNCH' || gesture === 'SWIPE') {
        handleAttack(gesture);
      } else if (gesture === 'BLOCK') {
        handleBlock(true);
      } else if (gesture === 'NONE') {
        handleBlock(false);
      }
    } else if (state.phase === 'running') {
      if (gesture === 'PUNCH' || gesture === 'SWIPE') {
        const PLAYER_X = 15;
        // Find closest enemy in range (in front of player)
        const targetEnemy = state.enemies.find(
          enemy => enemy.x >= PLAYER_X && enemy.x <= PLAYER_X + 45
        );
        if (targetEnemy) {
          dispatch({
            type: 'KILL_RUNNER_ENEMY',
            payload: { id: targetEnemy.id, scoreBonus: 250 }
          });
        }
      }
    }
  };

  const handleClaim = () => {
    // Grant loot and return to runner track
    dispatch({
      type: 'CLAIM_REWARD',
      payload: { scoreBonus: 100, gemsBonus: 2, hpBonus: 20 }
    });
  };

  const startNewRun = () => {
    dispatch({ type: 'START_GAME' });
  };

  const resetGame = () => {
    dispatch({ type: 'RESET_GAME' });
  };

  return {
    state,
    startNewRun,
    setGesture,
    handleAttack,
    handleBlock,
    handleClaim,
    resetGame
  };
}
