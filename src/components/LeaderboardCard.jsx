import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, ChevronUp, ChevronDown, Minus } from 'lucide-react';

const players = [
  {
    rank: '01',
    name: 'KINETIC_GHOST',
    rp: '2,450 RP',
    trend: 'up',
    bg: 'linear-gradient(135deg, #FF4D8D, #9B59B6)',
    initials: 'KG',
    highlight: true,
  },
  {
    rank: '02',
    name: 'VOXEL_STORM',
    rp: '2,390 RP',
    trend: 'neutral',
    bg: 'linear-gradient(135deg, #00E0FF, #0080FF)',
    initials: 'VS',
    highlight: false,
  },
  {
    rank: '03',
    name: 'REDACTED_7',
    rp: '2,310 RP',
    trend: 'down',
    bg: 'linear-gradient(135deg, #A3FF12, #00A040)',
    initials: 'R7',
    highlight: false,
  },
];

function TrendIcon({ trend }) {
  if (trend === 'up') return (
    <div className="flex flex-col" style={{ gap: '-2px' }}>
      <ChevronUp size={12} style={{ color: '#A3FF12', filter: 'drop-shadow(0 0 4px #A3FF12)', marginBottom: '-4px' }} />
      <ChevronUp size={12} style={{ color: '#A3FF12', filter: 'drop-shadow(0 0 4px #A3FF12)' }} />
    </div>
  );
  if (trend === 'down') return (
    <div className="flex flex-col">
      <ChevronDown size={12} style={{ color: '#FF4D8D', filter: 'drop-shadow(0 0 4px #FF4D8D)', marginTop: '-4px' }} />
      <ChevronDown size={12} style={{ color: '#FF4D8D', filter: 'drop-shadow(0 0 4px #FF4D8D)' }} />
    </div>
  );
  return <Minus size={14} style={{ color: 'rgba(180,190,220,0.4)' }} />;
}

export default function LeaderboardCard() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
      className="relative flex flex-col gap-4 p-6 rounded-sm h-full"
      style={{
        background: 'rgba(13, 15, 36, 0.9)',
        border: '1px solid rgba(0, 224, 255, 0.2)',
        boxShadow: '0 0 30px rgba(0,0,0,0.5), inset 0 0 30px rgba(0,224,255,0.03)',
      }}
    >
      {/* Tag */}
      <div
        className="absolute top-3 left-3 px-2 py-0.5 font-rajdhani font-bold text-[9px] tracking-[0.15em] uppercase rounded-sm"
        style={{
          background: 'rgba(0, 224, 255, 0.1)',
          color: '#00E0FF',
          border: '1px solid rgba(0,224,255,0.3)',
        }}
      >
        RANKINGS
      </div>

      {/* Title row */}
      <div className="flex items-center justify-between mt-4">
        <h2
          className="font-bebas text-2xl tracking-widest"
          style={{ color: '#fff' }}
        >
          LEADERBOARD
        </h2>
        <motion.button
          className="p-1 rounded"
          style={{ color: 'rgba(180,190,220,0.5)' }}
          whileHover={{ color: '#00E0FF', scale: 1.15 }}
          onClick={() => console.log('View full leaderboard')}
        >
          <ExternalLink size={16} />
        </motion.button>
      </div>

      {/* Players list */}
      <div className="flex flex-col gap-3">
        {players.map((player, i) => (
          <motion.div
            key={player.rank}
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
            className="flex items-center gap-3 p-3 rounded-sm"
            style={{
              background: player.highlight
                ? 'rgba(255, 77, 141, 0.08)'
                : 'rgba(255, 255, 255, 0.03)',
              border: player.highlight
                ? '1px solid rgba(255, 77, 141, 0.2)'
                : '1px solid rgba(255,255,255,0.05)',
            }}
          >
            {/* Rank number */}
            <span
              className="font-bebas text-xl w-8 text-center shrink-0"
              style={{
                color: player.highlight ? '#FF4D8D' : 'rgba(180,190,220,0.4)',
                textShadow: player.highlight ? '0 0 8px rgba(255,77,141,0.6)' : 'none',
              }}
            >
              {player.rank}
            </span>

            {/* Avatar */}
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center font-bebas text-xs text-white shrink-0"
              style={{
                background: player.bg,
                boxShadow: player.highlight ? '0 0 10px rgba(255,77,141,0.4)' : 'none',
              }}
            >
              {player.initials}
            </div>

            {/* Name + RP */}
            <div className="flex-1 min-w-0">
              <div
                className="font-rajdhani font-bold text-sm tracking-wider truncate"
                style={{ color: player.highlight ? '#fff' : 'rgba(200,210,240,0.8)' }}
              >
                {player.name}
              </div>
              <div
                className="font-rajdhani text-xs tracking-wider"
                style={{ color: 'rgba(180,190,220,0.4)' }}
              >
                {player.rp}
              </div>
            </div>

            {/* Trend */}
            <div className="shrink-0">
              <TrendIcon trend={player.trend} />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
