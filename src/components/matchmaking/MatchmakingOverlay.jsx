import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ShieldAlert } from 'lucide-react';

export default function MatchmakingOverlay({ currentStep }) {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    let timer1, timer2;
    if (currentStep === 0) {
      setLogs(['> INITIALIZING ARENA GAUNTLET UPLINK...']);
      timer1 = setTimeout(() => {
        setLogs(prev => [...prev, '> SEARCHING THE ARENA NETWORK FOR FIGHTERS...']);
      }, 800);
    } else if (currentStep === 1) {
      setLogs(prev => [
        ...prev,
        '> STABLE PEER FOUND.',
        '> SYNCHRONIZING NEURAL GAUNTLETS...'
      ]);
    } else if (currentStep === 2) {
      setLogs(prev => [
        ...prev,
        '> SYNC COMPLETE. LATENCY: 14ms.',
        '> OPPONENT FOUND: MECHA_RONIN [PLATINUM I]'
      ]);
    }

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [currentStep]);

  return (
    <div className="w-full max-w-md mx-auto p-4 bg-[#0d0f2a]/95 border border-[#00E0FF]/40 rounded-sm shadow-[0_0_25px_rgba(0,224,255,0.2)] font-mono text-xs text-[#00E0FF] relative overflow-hidden">
      {/* Glitch Scanlines */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 224, 255, 0.1) 50%, transparent 50%)',
          backgroundSize: '100% 4px'
        }}
      />
      
      <div className="flex items-center justify-between border-b border-[#00E0FF]/20 pb-2 mb-3">
        <div className="flex items-center gap-1.5 font-rajdhani font-bold tracking-widest text-[10px]">
          <Terminal size={12} className="animate-pulse" />
          CONNECTION LOGS
        </div>
        <div className="w-1.5 h-1.5 rounded-full bg-[#00E0FF] animate-ping" />
      </div>

      <div className="space-y-1.5 min-h-[100px] flex flex-col justify-end">
        <AnimatePresence>
          {logs.map((log, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className={`leading-relaxed tracking-wider ${
                log.includes('OPPONENT FOUND') 
                  ? 'text-[#A3FF12] font-bold drop-shadow-[0_0_6px_rgba(163,255,18,0.5)]' 
                  : log.includes('SYNCHRONIZING') 
                  ? 'text-[#FF4D8D]' 
                  : ''
              }`}
            >
              {log}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {currentStep === 2 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: [0, 1, 0, 1] }}
          transition={{ duration: 0.5, repeat: 0 }}
          className="mt-3 p-2 bg-[#A3FF12]/10 border border-[#A3FF12]/30 text-[#A3FF12] rounded-sm flex items-center gap-2 font-rajdhani font-bold tracking-widest text-center justify-center uppercase text-[10px]"
        >
          <ShieldAlert size={14} className="animate-bounce" />
          Neural Link Established — Match Ready
        </motion.div>
      )}
    </div>
  );
}
