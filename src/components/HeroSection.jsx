import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

// Fighter silhouette SVG
function FighterSilhouette({ flip = false, className = '' }) {
  return (
    <div
      className={`absolute top-0 bottom-0 w-48 opacity-10 pointer-events-none ${className}`}
      style={{
        background: 'linear-gradient(180deg, rgba(255,77,141,0.3) 0%, transparent 80%)',
        transform: flip ? 'scaleX(-1)' : 'none',
      }}
    >
      <svg viewBox="0 0 100 300" className="w-full h-full" fill="none">
        {/* Head */}
        <ellipse cx="50" cy="30" rx="14" ry="16" fill="rgba(255,77,141,0.4)" />
        {/* Body */}
        <rect x="34" y="46" width="32" height="60" rx="4" fill="rgba(255,77,141,0.3)" />
        {/* Left arm raised */}
        <rect x="10" y="46" width="24" height="10" rx="4" fill="rgba(255,77,141,0.3)" transform="rotate(-40 10 46)" />
        {/* Right arm */}
        <rect x="66" y="56" width="24" height="10" rx="4" fill="rgba(255,77,141,0.3)" transform="rotate(20 66 56)" />
        {/* Left leg */}
        <rect x="34" y="106" width="14" height="70" rx="4" fill="rgba(255,77,141,0.2)" transform="rotate(-5 34 106)" />
        {/* Right leg in stance */}
        <rect x="52" y="106" width="14" height="70" rx="4" fill="rgba(255,77,141,0.2)" transform="rotate(10 52 106)" />
      </svg>
    </div>
  );
}

export default function HeroSection({ onPlayNow }) {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden pt-16 pb-8"
      style={{
        background: `
          radial-gradient(ellipse 80% 50% at 50% 0%, rgba(255, 77, 141, 0.18) 0%, transparent 60%),
          radial-gradient(ellipse 50% 60% at 20% 50%, rgba(0, 224, 255, 0.08) 0%, transparent 50%),
          radial-gradient(ellipse 50% 60% at 80% 50%, rgba(163, 255, 18, 0.05) 0%, transparent 50%),
          linear-gradient(180deg, #0a0b1a 0%, #0d0f2a 50%, #0a0b1a 100%)
        `,
      }}
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-100"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 224, 255, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 224, 255, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Light rays */}
      {[-120, -60, 0, 60, 120].map((offset, i) => (
        <div
          key={i}
          className="absolute top-0 bottom-0 pointer-events-none"
          style={{
            left: `calc(50% + ${offset}px)`,
            width: '1px',
            background: `linear-gradient(180deg, transparent 0%, rgba(255, 77, 141, ${0.1 + i * 0.03}) 30%, transparent 100%)`,
            filter: 'blur(4px)',
          }}
        />
      ))}

      {/* Fighter silhouettes */}
      <FighterSilhouette className="left-4 md:left-16" />
      <FighterSilhouette flip className="right-4 md:right-16" />

      {/* Bottom vignette */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, #0a0b1a 100%)',
        }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 flex flex-col items-center px-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Alpha pill */}
        <motion.div variants={itemVariants}>
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 font-rajdhani font-bold text-xs tracking-[0.2em] uppercase"
            style={{
              color: '#A3FF12',
              border: '1px solid #A3FF12',
              boxShadow: '0 0 12px rgba(163, 255, 18, 0.3), inset 0 0 12px rgba(163, 255, 18, 0.05)',
              borderRadius: '2px',
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: '#A3FF12', boxShadow: '0 0 6px #A3FF12' }}
            />
            ALPHA SEASON 01 NOW LIVE
          </div>
        </motion.div>

        {/* Main title */}
        <motion.div variants={itemVariants} className="mb-6">
          <motion.h1
            className="font-bebas text-[clamp(4rem,12vw,9rem)] leading-none tracking-wider select-none"
            style={{
              background: 'linear-gradient(135deg, #FF4D8D 0%, #FF8CC8 45%, #00E0FF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 30px rgba(255, 77, 141, 0.5))',
            }}
            animate={{
              filter: [
                'drop-shadow(0 0 20px rgba(255, 77, 141, 0.5)) drop-shadow(2px 0 0 rgba(0, 224, 255, 0.3))',
                'drop-shadow(0 0 40px rgba(255, 77, 141, 0.7)) drop-shadow(-2px 0 0 rgba(0, 224, 255, 0.4))',
                'drop-shadow(0 0 20px rgba(255, 77, 141, 0.5)) drop-shadow(2px 0 0 rgba(0, 224, 255, 0.3))',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            GESTURE
            <br />
            ARENA
          </motion.h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="font-rajdhani font-semibold text-lg md:text-2xl tracking-[0.15em] uppercase mb-10"
          style={{
            color: 'rgba(220, 230, 255, 0.7)',
            fontStyle: 'italic',
          }}
        >
          FIGHT WITH YOUR HANDS. WIN WITH YOUR MIND.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 mb-12">
          {/* Play Now */}
          <motion.button
            className="relative font-bebas text-xl tracking-widest px-10 py-4 text-white min-w-[220px]"
            style={{
              background: 'linear-gradient(135deg, #FF4D8D, #FF2070)',
              clipPath: 'polygon(16px 0%, 100% 0%, calc(100% - 16px) 100%, 0% 100%)',
              boxShadow: '0 0 20px rgba(255, 77, 141, 0.6), 0 0 40px rgba(255, 77, 141, 0.3)',
            }}
            whileHover={{
              scale: 1.06,
              boxShadow: '0 0 35px rgba(255, 77, 141, 0.9), 0 0 70px rgba(255, 77, 141, 0.4)',
            }}
            whileTap={{ scale: 0.96 }}
            onClick={onPlayNow}
          >
            PLAY NOW 🎮
          </motion.button>

          {/* How to Play */}
          <motion.button
            className="font-bebas text-xl tracking-widest px-10 py-4 text-white min-w-[220px] relative"
            style={{
              background: 'transparent',
              border: '2px solid rgba(255, 255, 255, 0.5)',
              boxShadow: '0 0 0px rgba(255,255,255,0)',
            }}
            whileHover={{
              borderColor: '#00E0FF',
              boxShadow: '0 0 20px rgba(0, 224, 255, 0.4), inset 0 0 20px rgba(0, 224, 255, 0.05)',
              color: '#00E0FF',
              scale: 1.04,
            }}
            whileTap={{ scale: 0.96 }}
            onClick={() => console.log('HOW TO PLAY clicked')}
          >
            HOW TO PLAY 👊
          </motion.button>
        </motion.div>

        {/* Player Strip */}
        <motion.div variants={itemVariants} className="flex flex-col items-center gap-3">
          <div className="flex items-center gap-1">
            {[
              { bg: 'linear-gradient(135deg, #FF4D8D, #9B59B6)', label: 'P1' },
              { bg: 'linear-gradient(135deg, #00E0FF, #0080FF)', label: 'P2' },
              { bg: 'linear-gradient(135deg, #A3FF12, #00A040)', label: 'P3' },
            ].map((avatar, i) => (
              <div
                key={i}
                className="w-10 h-10 rounded-full flex items-center justify-center font-bebas text-sm text-white border-2"
                style={{
                  background: avatar.bg,
                  borderColor: '#0a0b1a',
                  marginLeft: i > 0 ? '-8px' : '0',
                  boxShadow: '0 0 8px rgba(255,77,141,0.3)',
                  zIndex: 3 - i,
                  position: 'relative',
                }}
              >
                {avatar.label}
              </div>
            ))}
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center font-rajdhani font-bold text-sm text-white border-2"
              style={{
                background: 'rgba(255,255,255,0.1)',
                borderColor: '#0a0b1a',
                marginLeft: '-8px',
                color: 'rgba(255,255,255,0.7)',
              }}
            >
              +
            </div>
          </div>
          <p
            className="font-rajdhani font-semibold text-xs tracking-[0.25em] uppercase"
            style={{ color: 'rgba(180, 190, 220, 0.6)' }}
          >
            JOIN 50K+ FIGHTERS WORLDWIDE
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
