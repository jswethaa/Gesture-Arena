import { useEffect, useRef, useState } from 'react';
import { Camera, CameraOff, Video } from 'lucide-react';

export default function CameraFeed({ sharedWebcam, onCameraReady, onHandDetected, onGestureDetected }) {
  const videoRef = useRef(null);
  const { stream, cameraStatus, enableCamera } = sharedWebcam || {};
  const [handDetectedLocal, setHandDetectedLocal] = useState(false);
  
  // Real-time motion states
  const [strikeMotion, setStrikeMotion] = useState(0);
  const [shieldMotion, setShieldMotion] = useState(0);
  const prevPixelsRef = useRef(null);
  const gestureCooldownRef = useRef(false);
  const activeGestureRef = useRef('NONE');

  // Request camera on mount if not active
  useEffect(() => {
    if (enableCamera && cameraStatus === 'idle') {
      enableCamera();
    }
  }, [enableCamera, cameraStatus]);

  // Bind stream to video element
  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  // Real-time Motion Detection Loop via Frame Differencing
  useEffect(() => {
    if (cameraStatus !== 'ready' || !stream) {
      if (onCameraReady) onCameraReady(false);
      return;
    }

    if (onCameraReady) onCameraReady(true);

    // Simulate hand detection after 1 second for HUD purposes
    const handTimer = setTimeout(() => {
      setHandDetectedLocal(true);
      if (onHandDetected) onHandDetected(true);
    }, 1000);

    const video = videoRef.current;
    if (!video) return;

    // Create offscreen canvas for fast pixel processing (low res to keep CPU minimal)
    const canvas = document.createElement('canvas');
    canvas.width = 48;
    canvas.height = 36;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrameId;
    let lastTime = 0;

    const processFrame = (timestamp) => {
      // Throttle to ~20 FPS for low CPU usage
      if (timestamp - lastTime < 50) {
        animFrameId = requestAnimationFrame(processFrame);
        return;
      }
      lastTime = timestamp;

      if (video.readyState === video.HAVE_ENOUGH_DATA) {
        // Mirror the canvas draw to align coordinates perfectly with the mirrored CSS video display
        ctx.save();
        ctx.translate(48, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(video, 0, 0, 48, 36);
        ctx.restore();

        const imgData = ctx.getImageData(0, 0, 48, 36);
        const currPixels = imgData.data;

        let diffLeft = 0;
        let diffRight = 0;

        if (prevPixelsRef.current) {
          // Compare current frame pixels with previous frame
          for (let i = 0; i < currPixels.length; i += 4) {
            const rDiff = Math.abs(currPixels[i] - prevPixelsRef.current[i]);
            const gDiff = Math.abs(currPixels[i+1] - prevPixelsRef.current[i+1]);
            const bDiff = Math.abs(currPixels[i+2] - prevPixelsRef.current[i+2]);
            const brightnessDiff = (rDiff + gDiff + bDiff) / 3;

            // Threshold for pixel motion
            if (brightnessDiff > 30) {
              const pixelIdx = i / 4;
              const x = pixelIdx % 48;
              // Divide processing grid vertically into left/right halves
              if (x < 24) {
                diffLeft++;
              } else {
                diffRight++;
              }
            }
          }
        }

        prevPixelsRef.current = currPixels;

        // Calculate motion percentage (amplify by 2.5x to be responsive)
        const totalZonePixels = 24 * 36;
        const leftPct = Math.min(100, Math.round((diffLeft / totalZonePixels) * 100 * 2.5));
        const rightPct = Math.min(100, Math.round((diffRight / totalZonePixels) * 100 * 2.5));

        setStrikeMotion(leftPct);
        setShieldMotion(rightPct);

        // Core Gesture Mapping Decision Logic
        if (!gestureCooldownRef.current) {
          if (leftPct > 22) { // Strike Zone Trigger
            // Alternates attacks PUNCH <-> SWIPE
            const nextGesture = activeGestureRef.current === 'PUNCH' ? 'SWIPE' : 'PUNCH';
            activeGestureRef.current = nextGesture;
            if (onGestureDetected) onGestureDetected(nextGesture);

            // Short cooldown to prevent command overlapping
            gestureCooldownRef.current = true;
            setTimeout(() => {
              gestureCooldownRef.current = false;
            }, 600);

          } else if (rightPct > 22) { // Shield Zone Trigger
            activeGestureRef.current = 'BLOCK';
            if (onGestureDetected) onGestureDetected('BLOCK');

            // Lock block shield for 1.2 seconds for playability
            gestureCooldownRef.current = true;
            setTimeout(() => {
              gestureCooldownRef.current = false;
              activeGestureRef.current = 'NONE';
              if (onGestureDetected) onGestureDetected('NONE');
            }, 1200);

          } else {
            // Clear current gesture if it falls below motion thresholds
            if (activeGestureRef.current !== 'NONE' && activeGestureRef.current !== 'BLOCK') {
              activeGestureRef.current = 'NONE';
              if (onGestureDetected) onGestureDetected('NONE');
            }
          }
        }
      }

      animFrameId = requestAnimationFrame(processFrame);
    };

    animFrameId = requestAnimationFrame(processFrame);

    return () => {
      clearTimeout(handTimer);
      cancelAnimationFrame(animFrameId);
    };
  }, [cameraStatus, stream, onGestureDetected, onCameraReady, onHandDetected]);

  return (
    <div className="relative w-full aspect-video rounded-sm bg-black border border-gray-800 overflow-hidden flex flex-col items-center justify-center">
      {/* HUD overlay boundaries */}
      <div className="absolute inset-4 border border-white/5 pointer-events-none z-10" />
      <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-[#00E0FF] pointer-events-none z-10" />
      <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-[#00E0FF] pointer-events-none z-10" />
      <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-[#00E0FF] pointer-events-none z-10" />
      <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-[#00E0FF] pointer-events-none z-10" />

      {(cameraStatus === 'requesting' || cameraStatus === 'idle') && (
        <div className="flex flex-col items-center gap-3 text-gray-400 z-10">
          <Camera className="w-8 h-8 animate-pulse text-[#00E0FF]" />
          <span className="font-rajdhani font-bold tracking-widest text-xs uppercase animate-pulse">
            Requesting Camera Permission...
          </span>
        </div>
      )}

      {cameraStatus === 'denied' && (
        <div className="flex flex-col items-center gap-3 text-red-400 p-4 text-center z-10">
          <CameraOff className="w-8 h-8 text-[#FF4D8D]" />
          <span className="font-rajdhani font-bold tracking-widest text-xs uppercase text-[#FF4D8D]">
            Camera Permission Denied
          </span>
          <p className="font-rajdhani text-[11px] text-gray-500 uppercase tracking-wider max-w-[240px]">
            Please enable camera access in your browser settings to test neural gestures.
          </p>
        </div>
      )}

      {cameraStatus === 'ready' && (
        <>
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover scale-x-[-1]" // mirror effect
          />

          {/* Interactive Bounding Zones (Strike vs Shield) */}
          <div className="absolute inset-0 flex z-20 pointer-events-none">
            {/* Left Zone: STRIKE ZONE (Pink) */}
            <div className="flex-1 h-full border-r border-[#FF4D8D]/25 relative flex flex-col justify-between p-3 bg-[#FF4D8D]/5">
              <div className="border border-[#FF4D8D]/40 rounded-sm p-1.5 bg-black/60 max-w-[120px] shadow-[0_0_8px_rgba(255,77,141,0.2)]">
                <span className="block font-bebas text-[11px] text-[#FF4D8D] tracking-widest leading-none">STRIKE ZONE</span>
                <span className="font-rajdhani font-bold text-[7px] text-white/50 tracking-wider">WAVE FOR ATTACK</span>
              </div>
              <div className="w-full max-w-[120px]">
                <div className="flex justify-between font-mono text-[7px] text-[#FF4D8D] mb-0.5">
                  <span>MOTION</span>
                  <span>{strikeMotion}%</span>
                </div>
                <div className="h-1.5 w-full bg-pink-950/40 rounded-full overflow-hidden border border-[#FF4D8D]/20">
                  <div className="h-full bg-gradient-to-r from-[#FF4D8D] to-[#FF8CC8] transition-all duration-75" style={{ width: `${strikeMotion}%` }} />
                </div>
              </div>
            </div>

            {/* Right Zone: SHIELD ZONE (Cyan) */}
            <div className="flex-1 h-full relative flex flex-col justify-between items-end p-3 bg-[#00E0FF]/5">
              <div className="border border-[#00E0FF]/40 rounded-sm p-1.5 bg-black/60 max-w-[120px] text-right shadow-[0_0_8px_rgba(0,224,255,0.2)]">
                <span className="block font-bebas text-[11px] text-[#00E0FF] tracking-widest leading-none">SHIELD ZONE</span>
                <span className="font-rajdhani font-bold text-[7px] text-white/50 tracking-wider">WAVE FOR SHIELD</span>
              </div>
              <div className="w-full max-w-[120px]">
                <div className="flex justify-between font-mono text-[7px] text-[#00E0FF] mb-0.5">
                  <span>{shieldMotion}%</span>
                  <span>MOTION</span>
                </div>
                <div className="h-1.5 w-full bg-cyan-950/40 rounded-full overflow-hidden border border-[#00E0FF]/20">
                  <div className="h-full bg-gradient-to-l from-[#00E0FF] to-[#80F0FF] transition-all duration-75" style={{ width: `${shieldMotion}%` }} />
                </div>
              </div>
            </div>
          </div>

          {/* Cyber HUD Overlays */}
          <div className="absolute bottom-3 left-3 bg-[#0a0b1a]/80 border border-[#00E0FF]/30 px-2 py-0.5 flex items-center gap-2 rounded-sm z-30">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A3FF12] animate-pulse" />
            <span className="font-mono text-[8px] text-white tracking-widest uppercase">
              SCANNER_LIVE: 20FPS
            </span>
          </div>

          <div className="absolute top-3 right-3 bg-[#0a0b1a]/80 border border-[#FF4D8D]/30 px-2 py-0.5 flex items-center gap-1.5 rounded-sm z-30">
            <span className="font-mono text-[8px] text-[#FF4D8D] tracking-widest uppercase animate-pulse">
              {activeGestureRef.current !== 'NONE' ? `DETECTED: ${activeGestureRef.current}` : 'LISTENING...'}
            </span>
          </div>

          {/* Scanlines layer */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-5 z-0"
            style={{
              backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.1) 50%, transparent 50%)',
              backgroundSize: '100% 4px'
            }}
          />
        </>
      )}
    </div>
  );
}
