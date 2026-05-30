import { motion } from 'framer-motion';
import { Activity, TrendingUp, Clock, Users } from 'lucide-react';

const stats = [
  { label: 'SYSTEMS STABLE', Icon: null, color: '#e2e8f0' },
  { label: 'CURRENT PRIZE POOL: 50,000 GEMS', Icon: TrendingUp, color: '#A3FF12' },
  { label: 'SEASON RESET IN: 04D 12H 30M', Icon: null, color: '#e2e8f0' },
  { label: '1,247 FIGHTERS ONLINE', Icon: Activity, color: '#A3FF12' },
];

export default function Marquee() {
  return (
    <div
      className="w-full overflow-hidden border-y border-[rgba(255,77,141,0.15)] flex items-center"
      style={{
        background: 'rgba(13, 15, 36, 0.6)',
        height: '40px',
        backdropFilter: 'blur(10px)',
      }}
    >
      <motion.div
        className="flex whitespace-nowrap items-center gap-16 px-4"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          duration: 25,
          ease: 'linear',
          repeat: Infinity,
        }}
      >
        {/* Render the list twice to create a seamless infinite loop */}
        {[...stats, ...stats, ...stats, ...stats].map((stat, i) => (
          <div key={i} className="flex items-center gap-2">
            {stat.Icon && (
              <stat.Icon size={14} style={{ color: stat.color }} />
            )}
            <span
              className="font-rajdhani font-bold text-xs tracking-widest uppercase"
              style={{ color: stat.color }}
            >
              {stat.label}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
