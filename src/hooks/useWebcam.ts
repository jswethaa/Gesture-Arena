import { useState, useEffect, useCallback, useRef } from 'react';

export function useWebcam() {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [cameraStatus, setCameraStatus] = useState<'idle' | 'requesting' | 'ready' | 'denied'>('idle');
  const activeRequestRef = useRef(false);

  const enableCamera = useCallback(async () => {
    if (stream) return stream;
    if (activeRequestRef.current) return null;

    activeRequestRef.current = true;
    setCameraStatus('requesting');
    
    const constraints = {
      video: {
        width: { ideal: 640 },
        height: { ideal: 480 },
        facingMode: 'user'
      }
    };

    try {
      let activeStream: MediaStream;
      try {
        activeStream = await navigator.mediaDevices.getUserMedia(constraints);
      } catch (err) {
        console.warn('Detailed camera constraints failed, falling back to simple video constraint:', err);
        activeStream = await navigator.mediaDevices.getUserMedia({ video: true });
      }

      setStream(activeStream);
      setCameraReady(true);
      setCameraStatus('ready');
      activeRequestRef.current = false;
      return activeStream;
    } catch (error) {
      console.error('Webcam permission denied or hardware error:', error);
      setCameraReady(false);
      setCameraStatus('denied');
      activeRequestRef.current = false;
      return null;
    }
  }, [stream]);

  const disableCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
      setCameraReady(false);
      setCameraStatus('idle');
    }
  }, [stream]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  return {
    stream,
    cameraReady,
    cameraStatus,
    enableCamera,
    disableCamera
  };
}
