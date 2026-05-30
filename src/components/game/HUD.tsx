import { Trophy, Compass, Shield, Zap } from 'lucide-react';

export default function HUD({ score, distance, gems, playerHp }) {
  // Render HP health cells
  const renderHPBar = (hp: number) => {
    const totalSegments = 10;
    const filledSegments = Math.ceil((hp / 100) * totalSegments);
    return (
      <div className="flex gap-1 w-32 md:w-48">
        {Array.from({ length: totalSegments }).map((_, idx) => (
          <div
            key={idx}
            className={`h-3 flex-1 skew-x-12 transition-all duration-300 ${
              idx < filledSegments
                ? 'bg-[#FF4D8D] shadow-[0_0_6px_#FF4D8D]'
                : 'bg-white/10'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="w-full relative z-20 flex flex-wrap items-center justify-between gap-4 p-4 bg-[#0d0f2a]/80 border-b border-[#00E0FF]/20 backdrop-blur-md font-rajdhani">
      {/* Score */}
      <div className="flex items-center gap-2">
        <div className="p-1.5 bg-[#00E0FF]/10 border border-[#00E0FF]/30 text-[#00E0FF] rounded-sm">
          <Trophy size={14} className="animate-pulse" />
        </div>
        <div>
          <span className="block font-rajdhani text-[9px] text-gray-500 font-bold uppercase tracking-widest leading-none">SCORE</span>
          <span className="font-orbitron font-bold text-sm md:text-base text-white tracking-wider">
            {score}
          </span>
        </div>
      </div>

      {/* Distance */}
      <div className="flex items-center gap-2">
        <div className="p-1.5 bg-[#A3FF12]/10 border border-[#A3FF12]/30 text-[#A3FF12] rounded-sm">
          <Compass size={14} />
        </div>
        <div>
          <span className="block font-rajdhani text-[9px] text-gray-500 font-bold uppercase tracking-widest leading-none">DISTANCE</span>
          <span className="font-orbitron font-bold text-sm md:text-base text-white tracking-wider">
            {Math.floor(distance)}m
          </span>
        </div>
      </div>

      {/* Gems */}
      <div className="flex items-center gap-2">
        <div className="p-1.5 bg-[#FF4D8D]/10 border border-[#FF4D8D]/30 text-[#FF4D8D] rounded-sm">
          <Zap size={14} />
        </div>
        <div>
          <span className="block font-rajdhani text-[9px] text-gray-500 font-bold uppercase tracking-widest leading-none">NEURAL GEMS</span>
          <span className="font-orbitron font-bold text-sm md:text-base text-white tracking-wider">
            {gems}
          </span>
        </div>
      </div>

      {/* Player HP */}
      <div className="flex items-center gap-3">
        <div className="text-right">
          <span className="block font-rajdhani text-[9px] text-gray-500 font-bold uppercase tracking-widest leading-none">VITALITY</span>
          <span className="font-mono text-xs text-[#FF4D8D] font-bold">{playerHp}%</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Shield size={14} className="text-[#FF4D8D]" />
          {renderHPBar(playerHp)}
        </div>
      </div>
    </div>
  );
}
