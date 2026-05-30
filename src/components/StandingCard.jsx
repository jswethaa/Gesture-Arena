import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { TrendingUp } from 'lucide-react';

const XP_CURRENT = 8450;
const XP_MAX = 10000;
const XP_PERCENT = (XP_CURRENT / XP_MAX) * 100;
const SEGMENT_COUNT = 10;

function XPProgressBar({ animate: shouldAnimate }) {
  const filledSegments = Math.round((XP_PERCENT / 100) * SEGMENT_COUNT);

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span
          className="font-rajdhani font-bold text-[10px] tracking-[0.15em] uppercase"
          style={{ color: 'rgba(180, 190, 220, 0.5)' }}
        >
          XP PROGRESS
        </span>
        <span
          className="font-rajdhani font-bold text-xs tracking-wider"
          style={{ color: 'rgba(180, 190, 220, 0.6)' }}
        >
          {XP_CURRENT.toLocaleString()} / {XP_MAX.toLocaleString()}
        </span>
      </div>
      <div className="flex gap-1">
        {Array.from({ length: SEGMENT_COUNT }).map((_, i) => {
          const filled = i < filledSegments;
          const isPartial = i === filledSegments && XP_PERCENT % (100 / SEGMENT_COUNT) > 0;
          return (
            <motion.div
              key={i}
              className="h-3 flex-1 rounded-sm overflow-hidden"
              style={{
                background: filled || isPartial
                  ? 'transparent'
                  : 'rgba(255,255,255,0.08)',
              }}
              initial={{ opacity: 0, scaleX: 0 }}
              animate={shouldAnimate ? { opacity: 1, scaleX: 1 } : {}}
              transition={{ duration: 0.3, delay: i * 0.07 }}
            >
              {(filled || isPartial) && (
                <div
                  className="h-full w-full"
                  style={{
                    background: filled
                      ? 'linear-gradient(90deg, #FF4D8D, #FF8CC8)'
                      : 'linear-gradient(90deg, #FF4D8D, #FF8CC8)',
                    opacity: filled ? 1 : 0.5,
                    boxShadow: filled ? '0 0 6px rgba(255,77,141,0.5)' : 'none',
                  }}
                />
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default function StandingCard() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative flex flex-col gap-5 p-6 rounded-sm h-full"
      style={{
        background: 'rgba(13, 15, 36, 0.9)',
        border: '1px solid rgba(255, 77, 141, 0.2)',
        boxShadow: '0 0 30px rgba(0,0,0,0.5), inset 0 0 30px rgba(255,77,141,0.03)',
      }}
    >
      {/* Tag */}
      <div
        className="absolute top-3 left-3 px-2 py-0.5 font-rajdhani font-bold text-[9px] tracking-[0.15em] uppercase rounded-sm"
        style={{
          background: 'rgba(255, 77, 141, 0.15)',
          color: '#FF4D8D',
          border: '1px solid rgba(255,77,141,0.3)',
        }}
      >
        STATS
      </div>

      {/* Title */}
      <h2
        className="font-bebas text-2xl tracking-widest mt-4"
        style={{ color: '#fff', letterSpacing: '0.1em' }}
      >
        YOUR STANDING
      </h2>

      {/* Rank */}
      <div className="flex items-center justify-between">
        <span
          className="font-rajdhani font-bold text-xs tracking-[0.15em] uppercase"
          style={{ color: 'rgba(180, 190, 220, 0.55)' }}
        >
          RANK
        </span>
        <motion.span
          className="font-bebas text-2xl tracking-wider"
          style={{
            color: '#00E0FF',
            textShadow: '0 0 12px rgba(0, 224, 255, 0.7)',
            fontStyle: 'italic',
          }}
          animate={{ textShadow: ['0 0 12px rgba(0,224,255,0.5)', '0 0 22px rgba(0,224,255,0.9)', '0 0 12px rgba(0,224,255,0.5)'] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          PLATINUM III
        </motion.span>
      </div>

      {/* Divider */}
      <div style={{ height: '1px', background: 'rgba(255,77,141,0.1)' }} />

      {/* Win Rate */}
      <div className="flex items-center justify-between">
        <span
          className="font-rajdhani font-bold text-xs tracking-[0.15em] uppercase"
          style={{ color: 'rgba(180, 190, 220, 0.55)' }}
        >
          WIN RATE
        </span>
        <div className="flex items-center gap-2">
          <TrendingUp size={14} style={{ color: '#A3FF12', filter: 'drop-shadow(0 0 4px #A3FF12)' }} />
          <span
            className="font-bebas text-3xl"
            style={{
              color: '#A3FF12',
              textShadow: '0 0 14px rgba(163, 255, 18, 0.7)',
              fontStyle: 'italic',
            }}
          >
            68.4%
          </span>
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: '1px', background: 'rgba(255,77,141,0.1)' }} />

      {/* XP Progress */}
      <XPProgressBar animate={isInView} />
    </motion.div>
  );
}
