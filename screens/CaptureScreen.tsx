import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Button } from '../components/ui/Button';
import { ANGLE_ORDER, PhotoAngle, CaptureSession } from '../types';
import { Camera, Check, RefreshCw, ChevronRight, AlertCircle, ArrowLeft } from 'lucide-react';

interface CaptureScreenProps {
  session: CaptureSession;
  onPhotoTaken: (angle: PhotoAngle, photoData: string) => void;
  onComplete: () => void;
  onBack: () => void;
}

export const CaptureScreen: React.FC<CaptureScreenProps> = ({ session, onPhotoTaken, onComplete, onBack }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [cameraReady, setCameraReady] = useState(false);

  const currentAngle = ANGLE_ORDER[session.currentAngleIndex];
  const isLastPhoto = session.currentAngleIndex === ANGLE_ORDER.length - 1;
  const currentPhoto = session.photos[currentAngle];

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { 
          facingMode: { ideal: 'environment' },
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        },
        audio: false,
      });
      
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setCameraReady(true);
      setError(null);
    } catch (err) {
      console.error("Camera error:", err);
      setError("Unable to access camera. Please allow permission or use a device with a camera.");
    }
  };

  useEffect(() => {
    startCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const capturePhoto = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    
    // Set canvas dimensions to match video stream
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext('2d');
    if (context) {
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
      onPhotoTaken(currentAngle, dataUrl);
    }
  }, [currentAngle, onPhotoTaken]);

  const retakePhoto = () => {
    onPhotoTaken(currentAngle, ""); // Clear current photo
  };

  const nextStep = () => {
    // Logic handled in parent state update via onPhotoTaken implicitly moving index? 
    // Actually, parent handles index. We just check if current photo exists.
    if (currentPhoto) {
        // This effectively triggers the parent to check completion
    }
  };

  // Guidance Text Helper
  const getGuidance = (angle: PhotoAngle) => {
    switch(angle) {
      case PhotoAngle.FRONT: return "Position object in center, Front Face.";
      case PhotoAngle.BACK: return "Rotate object 180°, Back Face.";
      case PhotoAngle.LEFT: return "Rotate object 90° Left.";
      case PhotoAngle.RIGHT: return "Rotate object 90° Right (relative to front).";
      case PhotoAngle.TOP: return "Move camera above the object.";
      case PhotoAngle.BOTTOM: return "Flip object carefully to see the bottom.";
      default: return "";
    }
  };

  return (
    <div className="flex flex-col h-full bg-black relative">
      {/* Hidden Canvas for capture */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Header / Progress */}
      <div className="absolute top-0 left-0 right-0 z-20 p-4 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center">
            <button 
              onClick={onBack} 
              className="mr-3 p-2 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/10 hover:bg-white/20 active:scale-95 transition-all"
              aria-label="Go Back"
            >
              <ArrowLeft size={20} />
            </button>
            <span className="text-white font-bold drop-shadow-md">
              Step {session.currentAngleIndex + 1}/{ANGLE_ORDER.length}
            </span>
          </div>
          <span className="bg-indigo-600/90 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg border border-indigo-400/30">
            {currentAngle} View
          </span>
        </div>
        {/* Progress Bar */}
        <div className="h-1.5 w-full bg-gray-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-indigo-500 transition-all duration-300" 
            style={{ width: `${((session.currentAngleIndex) / ANGLE_ORDER.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Viewport Area */}
      <div className="flex-1 relative overflow-hidden flex items-center justify-center">
        {error ? (
          <div className="text-center p-6 max-w-sm">
            <AlertCircle size={48} className="mx-auto text-red-500 mb-4" />
            <p className="text-slate-300">{error}</p>
            <Button onClick={startCamera} variant="secondary" className="mt-4">Try Again</Button>
          </div>
        ) : !currentPhoto ? (
          <>
            {/* Live Camera Feed */}
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              muted 
              className="absolute inset-0 w-full h-full object-cover" 
            />
            {/* Overlay Guides */}
            <div className="absolute inset-0 pointer-events-none border-2 border-white/20 m-8 rounded-3xl border-dashed">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                 <div className="w-12 h-12 border-t-2 border-l-2 border-white/50" />
                 <div className="w-12 h-12 border-b-2 border-r-2 border-white/50 -mt-2 -ml-2" />
              </div>
            </div>
            
            <div className="absolute bottom-8 left-0 right-0 text-center px-6">
                <p className="text-white text-lg font-medium drop-shadow-lg bg-black/40 inline-block px-4 py-2 rounded-xl backdrop-blur-md">
                   {getGuidance(currentAngle)}
                </p>
            </div>
          </>
        ) : (
          /* Photo Review Mode */
          <div className="relative w-full h-full">
            <img 
              src={currentPhoto} 
              alt="Review" 
              className="w-full h-full object-cover" 
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <div className="bg-green-500/20 p-4 rounded-full backdrop-blur-md border border-green-500/50">
                <Check size={48} className="text-green-400" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Controls Footer */}
      <div className="bg-surface p-6 pb-8 border-t border-slate-700">
        <div className="flex items-center justify-between gap-4">
          {!currentPhoto ? (
            <div className="w-full flex justify-center">
                <button 
                  onClick={capturePhoto}
                  disabled={!cameraReady}
                  className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center p-1 hover:scale-105 active:scale-95 transition-transform"
                >
                  <div className="w-full h-full bg-white rounded-full" />
                </button>
            </div>
          ) : (
            <>
              <Button onClick={retakePhoto} variant="secondary" icon={<RefreshCw size={18} />}>
                Retake
              </Button>
              {isLastPhoto ? (
                <Button onClick={onComplete} icon={<Check size={18} />}>
                   Finish
                </Button>
              ) : (
                <Button onClick={() => {}} className="pointer-events-none opacity-50" icon={<ChevronRight size={18} />}>
                   Next (Auto)
                </Button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};