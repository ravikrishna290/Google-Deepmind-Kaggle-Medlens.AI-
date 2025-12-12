import React, { useRef, useState, useEffect } from 'react';
import { SwitchCamera, X } from 'lucide-react';

interface CameraCaptureProps {
  onCapture: (imageSrc: string) => void;
  onClose: () => void;
}

const CameraCapture: React.FC<CameraCaptureProps> = ({ onCapture, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let currentStream: MediaStream | null = null;
    let isMounted = true;

    const initCamera = async () => {
      try {
        // Attempt 1: Try with specific facing mode
        try {
          currentStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: facingMode }
          });
        } catch (constraintErr) {
          // Attempt 2: Fallback to any video source (fixes issues on desktops or if facingMode not supported)
          console.warn("Specific facing mode failed, falling back to any video source", constraintErr);
          currentStream = await navigator.mediaDevices.getUserMedia({
            video: true
          });
        }

        if (isMounted && currentStream) {
          if (videoRef.current) {
            videoRef.current.srcObject = currentStream;
          }
          setError(null);
        } else {
          // If unmounted during setup, stop immediately
          currentStream?.getTracks().forEach(track => track.stop());
        }
      } catch (err) {
        console.error("Error accessing camera:", err);
        if (isMounted) {
          setError("Unable to access camera. Please ensure you have allowed camera permissions in your browser settings.");
        }
      }
    };

    initCamera();

    // Cleanup function to stop tracks when component unmounts or facingMode changes
    return () => {
      isMounted = false;
      if (currentStream) {
        currentStream.getTracks().forEach(track => track.stop());
      }
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    };
  }, [facingMode]);

  const handleCapture = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0);
        // Compress slightly to save bandwidth, JPEG 0.8
        const imageSrc = canvas.toDataURL('image/jpeg', 0.8);
        onCapture(imageSrc);
      }
    }
  };

  const toggleCamera = () => {
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
  };

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      <div className="relative flex-1 bg-black flex items-center justify-center overflow-hidden">
        {error ? (
          <div className="text-white text-center p-6 max-w-md mx-auto">
            <div className="bg-red-900/50 border border-red-700 rounded-xl p-6">
              <p className="mb-4 font-medium">{error}</p>
              <button 
                onClick={onClose} 
                className="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            muted
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 z-20"
        >
          <X size={24} />
        </button>
      </div>

      {/* Controls */}
      {!error && (
        <div className="bg-black/90 p-6 flex items-center justify-around pb-8 safe-area-bottom z-20">
          <button 
            onClick={onClose}
            className="p-3 rounded-full text-white hover:bg-gray-800"
          >
            <span className="text-sm">Cancel</span>
          </button>
          
          <button 
            onClick={handleCapture}
            className="w-16 h-16 rounded-full border-4 border-white bg-teal-500 hover:bg-teal-400 flex items-center justify-center shadow-lg transition-transform active:scale-95"
            aria-label="Take photo"
          >
            <div className="w-14 h-14 rounded-full border-2 border-transparent" />
          </button>

          <button 
            onClick={toggleCamera}
            className="p-3 rounded-full text-white bg-gray-800 hover:bg-gray-700"
            aria-label="Switch camera"
          >
            <SwitchCamera size={24} />
          </button>
        </div>
      )}
    </div>
  );
};

export default CameraCapture;