import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Play, ShieldAlert, Sparkles } from 'lucide-react';
import CameraFeed from './CameraFeed';
import GestureStatusCard from './GestureStatusCard';

export default function PreflightScreen({ sharedWebcam, onReady, onBack }) {
  const [cameraReady, setCameraReady] = useState(false);
  const [handDetected, setHandDetected] = useState(false);
  const [currentGesture, setCurrentGesture] = useState('NONE');

  const handleCameraReady = (ready) => {
    setCameraReady(ready);
  };

  const handleHandDetected = (detected) => {
    setHandDetected(detected);
  };

  const handleGestureDetected = (gesture) => {
    setCurrentGesture(gesture);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="relative flex-1 w-full flex flex-col bg-[#0a0b1a] py-6 px-4 md:px-8 max-w-6xl mx-auto"
    >
      {/* Back button */}
      <div className="mb-4">
        <button
          onClick={onBack}
          className="group flex items-center gap-2 font-rajdhani font-bold tracking-widest text-xs text-gray-400 hover:text-[#FF4D8D] transition-colors"
        >
          <ArrowLeft size={14} className="group-hover:translate-x-[-2px] transition-transform" />
          BACK TO LOBBY
        </button>
      </div>

      {/* Header */}
      <div className="mb-8">
        <h1 className="font-bebas text-4xl md:text-5xl tracking-wider text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
          READY YOUR GAUNTLETS
        </h1>
        <p className="font-rajdhani font-semibold text-xs md:text-sm tracking-widest text-[#00E0FF] uppercase mt-1">
          Enable camera and test core gestures before entering the arena.
        </p>
      </div>

      {/* Main Grid: Left webcam, Right gesture cards */}
      <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-6 items-stretch flex-1">
        {/* Left column: Camera Feed */}
        <div className="flex flex-col gap-4">
          <div className="flex-1 flex flex-col justify-center">
            <CameraFeed
              sharedWebcam={sharedWebcam}
              onCameraReady={handleCameraReady}
              onHandDetected={handleHandDetected}
              onGestureDetected={handleGestureDetected}
            />
          </div>

          {/* Diagnostic Overlay Info */}
          <div className="p-3 bg-[#0d0f2a]/60 border border-gray-800 rounded-sm">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
              <div>
                <span className="block font-rajdhani text-[9px] text-gray-500 font-bold uppercase tracking-wider">CAMERA STATUS</span>
                <span className={`font-rajdhani font-bold text-xs uppercase ${cameraReady ? 'text-[#A3FF12]' : 'text-[#FF4D8D]'}`}>
                  {cameraReady ? 'READY' : 'WAITING...'}
                </span>
              </div>
              <div>
                <span className="block font-rajdhani text-[9px] text-gray-500 font-bold uppercase tracking-wider">HAND DETECTED</span>
                <span className={`font-rajdhani font-bold text-xs uppercase ${handDetected ? 'text-[#00E0FF]' : 'text-gray-400'}`}>
                  {handDetected ? 'YES' : 'NO'}
                </span>
              </div>
              <div>
                <span className="block font-rajdhani text-[9px] text-gray-500 font-bold uppercase tracking-wider">GESTURE MODE</span>
                <span className="font-rajdhani font-bold text-xs uppercase text-[#A3FF12]">
                  SIMULATED
                </span>
              </div>
              <div>
                <span className="block font-rajdhani text-[9px] text-gray-500 font-bold uppercase tracking-wider">CURRENT GESTURE</span>
                <span className="font-rajdhani font-bold text-xs uppercase text-white tracking-widest drop-shadow-[0_0_5px_#00E0FF]">
                  {currentGesture}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Gesture testing cards */}
        <div className="flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="px-1 border-b border-gray-800 pb-2">
              <span className="font-rajdhani text-[10px] text-gray-400 font-bold tracking-widest uppercase">
                TEST CORE MOVES
              </span>
            </div>

            <GestureStatusCard
              title="Punch"
              description="Fast forward strike"
              active={currentGesture === 'PUNCH'}
            />

            <GestureStatusCard
              title="Swipe"
              description="Horizontal attack"
              active={currentGesture === 'SWIPE'}
            />

            <GestureStatusCard
              title="Block"
              description="Defensive pose"
              active={currentGesture === 'BLOCK'}
            />
          </div>

          {/* Tips block */}
          <div className="p-3 bg-[#0d0f2a]/80 border border-[#A3FF12]/20 rounded-sm flex items-start gap-2.5">
            <Sparkles size={16} className="text-[#A3FF12] shrink-0 mt-0.5" />
            <p className="font-rajdhani text-[10px] leading-relaxed text-[#A3FF12]/80 uppercase tracking-widest font-bold">
              Tip: Position your hand clearly inside the frame. The simulator cycles gestures to demonstrate reactive controls.
            </p>
          </div>

          {/* Action button */}
          <motion.button
            disabled={!cameraReady}
            onClick={onReady}
            className={`w-full py-4 relative flex items-center justify-center gap-2.5 font-bebas text-2xl tracking-widest transition-all duration-300 ${
              cameraReady
                ? 'text-white'
                : 'text-gray-500 cursor-not-allowed opacity-50'
            }`}
            style={{
              clipPath: 'polygon(15px 0%, 100% 0%, calc(100% - 15px) 100%, 0% 100%)',
              background: cameraReady 
                ? 'linear-gradient(135deg, #00E0FF, #0080FF)' 
                : 'rgba(255, 255, 255, 0.05)',
              border: cameraReady 
                ? 'none' 
                : '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: cameraReady 
                ? '0 0 25px rgba(0, 224, 255, 0.4)' 
                : 'none',
            }}
            whileHover={cameraReady ? { scale: 1.03 } : {}}
            whileTap={cameraReady ? { scale: 0.97 } : {}}
          >
            {cameraReady && (
              <div className="absolute inset-0 border border-white/20 pointer-events-none" />
            )}
            <Play size={20} className={cameraReady ? 'animate-pulse' : ''} fill={cameraReady ? 'white' : 'none'} />
            I'M READY
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
