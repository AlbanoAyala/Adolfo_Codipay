import React, { useRef, useEffect, useState } from 'react';
import { Camera, X, RefreshCw } from 'lucide-react';

interface CameraViewProps {
  onCapture: (imageData: string) => void;
  onClose: () => void;
}

const CameraView: React.FC<CameraViewProps> = ({ onCapture, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    startCamera();
    return () => stopCamera();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error(err);
      setError('Unable to access camera. Please allow permissions.');
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');

      if (context) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageData = canvas.toDataURL('image/jpeg', 0.8);
        stopCamera();
        onCapture(imageData);
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onCapture(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-between py-8">
      {/* Header */}
      <div className="w-full px-6 flex justify-between items-center text-white">
        <h2 className="text-lg font-semibold">Scan Receipt</h2>
        <button onClick={onClose} className="p-2 bg-white/20 rounded-full">
          <X size={24} />
        </button>
      </div>

      {/* Viewfinder */}
      <div className="relative w-full aspect-[3/4] max-w-sm bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border border-gray-700">
        {error ? (
          <div className="flex flex-col items-center justify-center h-full p-6 text-center">
            <p className="text-red-400 mb-4">{error}</p>
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleFileUpload}
              className="text-white text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-50 file:text-brand-700 hover:file:bg-brand-100"
            />
          </div>
        ) : (
          <>
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              className="w-full h-full object-cover"
            />
            {/* Guide overlay */}
            <div className="absolute inset-8 border-2 border-white/50 rounded-lg pointer-events-none flex flex-col justify-between">
              <div className="flex justify-between">
                <div className="w-4 h-4 border-l-4 border-t-4 border-brand-500 -ml-1 -mt-1"></div>
                <div className="w-4 h-4 border-r-4 border-t-4 border-brand-500 -mr-1 -mt-1"></div>
              </div>
              <div className="flex justify-between">
                <div className="w-4 h-4 border-l-4 border-b-4 border-brand-500 -ml-1 -mb-1"></div>
                <div className="w-4 h-4 border-r-4 border-b-4 border-brand-500 -mr-1 -mb-1"></div>
              </div>
            </div>
            {/* Scanning line animation */}
            <div className="absolute top-0 left-0 w-full h-1 bg-brand-500/80 shadow-[0_0_15px_rgba(139,92,246,0.8)] animate-[scan_2s_ease-in-out_infinite]"></div>
          </>
        )}
        <canvas ref={canvasRef} className="hidden" />
      </div>

      {/* Controls */}
      <div className="w-full px-8 flex justify-between items-center">
        <label className="flex flex-col items-center gap-1 text-white/70 text-xs cursor-pointer">
          <div className="p-3 bg-white/10 rounded-full">
             <span className="text-xl">🖼️</span>
          </div>
          Import
          <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
        </label>

        <button 
          onClick={handleCapture}
          className="w-20 h-20 rounded-full bg-white border-4 border-gray-300 flex items-center justify-center active:scale-95 transition-transform"
        >
          <div className="w-16 h-16 rounded-full bg-brand-600 border-2 border-white"></div>
        </button>

        <button 
          onClick={() => { stopCamera(); startCamera(); }}
          className="flex flex-col items-center gap-1 text-white/70 text-xs"
        >
          <div className="p-3 bg-white/10 rounded-full">
            <RefreshCw size={24} />
          </div>
          Retake
        </button>
      </div>

      <style>{`
        @keyframes scan {
          0% { top: 10%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 90%; opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default CameraView;