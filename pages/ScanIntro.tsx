import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Upload, ArrowLeft, Loader2 } from 'lucide-react';
import CameraView from '../components/CameraView';
import { parseReceiptImage } from '../services/geminiService';
import { useAppContext } from '../App';
import { BillSession, Participant } from '../types';

const ScanIntro: React.FC = () => {
  const navigate = useNavigate();
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const { setSession } = useAppContext();

  const handleImageCaptured = async (base64Image: string) => {
    setIsCameraOpen(false);
    setIsProcessing(true);

    try {
      const result = await parseReceiptImage(base64Image);
      
      const currentUser: Participant = {
        id: 'user-me',
        name: 'Me',
        avatar: 'https://ui-avatars.com/api/?name=Me&background=8b5cf6&color=fff',
        isCurrentUser: true
      };

      const newSession: BillSession = {
        id: `session-${Date.now()}`,
        status: 'splitting',
        items: result.items,
        subtotal: result.total, // Using total as subtotal initially
        tax: result.tax,
        total: result.total,
        currency: result.currency,
        participants: [currentUser],
        tipPercentage: 10,
      };

      setSession(newSession);
      navigate('/split');
    } catch (error) {
      console.error(error);
      alert('Failed to analyze receipt. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (isProcessing) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-white p-8 text-center">
        <div className="w-20 h-20 bg-brand-50 rounded-full flex items-center justify-center mb-6 relative">
          <Loader2 className="w-10 h-10 text-brand-600 animate-spin" />
          <div className="absolute inset-0 rounded-full border-4 border-brand-100 border-t-brand-600 animate-spin"></div>
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Analyzing Receipt...</h2>
        <p className="text-gray-500 text-sm">Our AI is extracting items and prices.</p>
        
        <div className="mt-8 w-full max-w-xs bg-gray-100 rounded-full h-2 overflow-hidden">
           <div className="h-full bg-brand-500 animate-[loading_1.5s_ease-in-out_infinite] w-1/2"></div>
        </div>
        <style>{`
          @keyframes loading {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(200%); }
          }
        `}</style>
      </div>
    );
  }

  if (isCameraOpen) {
    return <CameraView onCapture={handleImageCaptured} onClose={() => setIsCameraOpen(false)} />;
  }

  return (
    <div className="h-full bg-white flex flex-col">
      <div className="p-6">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600 rounded-full hover:bg-gray-100">
          <ArrowLeft size={24} />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-8 pb-12">
        <div className="w-64 h-64 mb-8 relative">
           {/* Decorative circles */}
           <div className="absolute inset-0 bg-brand-50 rounded-full animate-pulse"></div>
           <div className="absolute inset-8 bg-brand-100 rounded-full opacity-50"></div>
           <img 
             src="https://illustrations.popsy.co/purple/surr-uploading.svg" 
             alt="Scan illustration" 
             className="relative z-10 w-full h-full object-contain"
           />
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-3 text-center">Add a Receipt</h1>
        <p className="text-gray-500 text-center mb-8">
          Take a photo of your bill or upload an image to split it instantly with friends.
        </p>

        <div className="w-full space-y-4">
          <button 
            onClick={() => setIsCameraOpen(true)}
            className="w-full py-4 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold flex items-center justify-center gap-3 shadow-lg shadow-brand-200 transition-all active:scale-95"
          >
            <Camera size={20} />
            Scan with Camera
          </button>

          <label className="w-full py-4 bg-white border-2 border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl font-semibold flex items-center justify-center gap-3 cursor-pointer transition-all active:scale-95">
            <Upload size={20} />
            Upload from Gallery
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onloadend = () => handleImageCaptured(reader.result as string);
                  reader.readAsDataURL(file);
                }
              }} 
            />
          </label>
        </div>
      </div>
    </div>
  );
};

export default ScanIntro;