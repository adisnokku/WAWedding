import React, { useState, useEffect } from 'react';
import { Wish, WeddingDetails } from '../types';
import { X, Play, Pause, ChevronLeft, ChevronRight, Heart, QrCode, Sparkles, Fullscreen } from 'lucide-react';
import { QRCodeImage } from './QRCodeImage';

interface PresenterModeProps {
  wishes: Wish[];
  details: WeddingDetails;
  onExit: () => void;
  onLikeWish: (id: string) => void;
  onOpenWishModal?: () => void;
}

export const PresenterMode: React.FC<PresenterModeProps> = ({
  wishes,
  details,
  onExit,
  onLikeWish,
  onOpenWishModal
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || wishes.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % wishes.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [isPaused, wishes.length]);

  const currentWish = wishes[currentIndex] || wishes[0];

  return (
    <div className="fixed inset-0 z-50 bg-[#25181e] text-white flex flex-col justify-between overflow-hidden select-none animate-fade-in">
      {/* Background Animated Bokeh Blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-[#fce4ec] blur-[140px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-[#ffe088] blur-[160px] animate-pulse" style={{ animationDelay: '3s' }} />
      </div>

      {/* Presenter Top Header Bar */}
      <div className="relative z-20 px-8 py-6 flex items-center justify-between border-b border-white/10 bg-black/20 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-[#ffe088] text-[#574500] font-serif font-bold flex items-center justify-center text-lg">
            W&A
          </div>
          <div>
            <h1 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-white">
              Everlasting Wishboard
            </h1>
            <p className="text-xs text-[#ffe088] uppercase tracking-widest font-semibold">
              Wanwisa & Adisorn's Wedding Reception
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>LIVE RECEPTION DISPLAY</span>
          </div>

          <button
            onClick={onExit}
            className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-full text-xs uppercase font-semibold tracking-wider transition-colors"
          >
            <X className="w-4 h-4" />
            Exit Stage View
          </button>
        </div>
      </div>

      {/* Main Center Stage Slide */}
      <div className="relative z-10 max-w-5xl mx-auto w-full px-6 flex-1 flex items-center justify-center py-8">
        <div className="w-full bg-white/10 backdrop-blur-2xl p-8 sm:p-12 rounded-[40px] border border-white/20 shadow-2xl flex flex-col md:flex-row gap-8 items-center relative transition-all duration-700">
          
          {/* Photo if present */}
          {currentWish.photoUrl && (
            <div className="w-full md:w-1/2 aspect-[3/4] max-h-[440px] rounded-3xl overflow-hidden shadow-2xl border border-white/30 flex-shrink-0">
              <img
                src={currentWish.photoUrl}
                alt={`Photo from ${currentWish.sender}`}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Wish Message */}
          <div className={`flex flex-col justify-between w-full ${currentWish.photoUrl ? 'md:w-1/2' : 'w-full text-center py-8'}`}>
            <div>
              <span className="inline-block px-4 py-1 rounded-full bg-[#ffe088] text-[#574500] text-xs font-bold uppercase tracking-widest mb-6">
                {currentWish.relationship}
              </span>
              <p className="font-serif text-2xl sm:text-3xl lg:text-4xl text-white leading-relaxed italic font-normal my-2">
                "{currentWish.message}"
              </p>
            </div>

            <div className="mt-10 flex items-center justify-between border-t border-white/15 pt-6">
              <div className="flex items-center gap-4">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg text-black shadow-md"
                  style={{ backgroundColor: currentWish.avatarBgColor || '#ffe088' }}
                >
                  {currentWish.avatarLetter || currentWish.sender.charAt(0)}
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-semibold text-lg text-white">{currentWish.sender}</span>
                  <span className="text-xs text-white/60">{currentWish.createdAt}</span>
                </div>
              </div>

              <button
                onClick={() => onLikeWish(currentWish.id)}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-sm font-semibold transition-colors"
              >
                <Heart className="w-4 h-4 fill-white text-white" />
                <span>{currentWish.likes}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Prominent Stage QR Code Card */}
        <div className="hidden lg:flex flex-col items-center bg-white/95 text-[#201a1c] p-4 sm:p-5 rounded-3xl border border-white/40 shadow-2xl backdrop-blur-md shrink-0 w-52 text-center gap-3">
          <div className="flex items-center gap-1.5 text-[#735c00] font-bold text-xs uppercase tracking-wider">
            <QrCode className="w-4 h-4" />
            <span>Scan to Wish</span>
          </div>
          
          <div className="w-36 h-36 p-2 bg-white rounded-2xl shadow-inner border border-[#735c00]/15 flex items-center justify-center overflow-hidden">
            <QRCodeImage size={240} />
          </div>

          <p className="text-[11px] text-[#4d4447] leading-tight">
            Scan with smartphone camera to send a blessing live
          </p>

          {onOpenWishModal && (
            <button
              onClick={onOpenWishModal}
              className="w-full py-2 bg-[#735c00] hover:bg-[#614e00] text-white rounded-full text-[11px] font-semibold uppercase tracking-wider transition-all shadow-sm"
            >
              Leave a Wish
            </button>
          )}
        </div>
      </div>

      {/* Stage Control Footer */}
      <div className="relative z-20 px-8 py-5 border-t border-white/10 bg-black/30 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Navigation Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setCurrentIndex((prev) => (prev - 1 + wishes.length) % wishes.length)}
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="px-4 py-2 rounded-full bg-[#ffe088] text-[#574500] text-xs font-bold uppercase tracking-widest flex items-center gap-2"
          >
            {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            <span>{isPaused ? "Play" : "Pause"}</span>
          </button>

          <button
            onClick={() => setCurrentIndex((prev) => (prev + 1) % wishes.length)}
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* QR Badge Prompt with Embedded Thumbnail for Smaller Screens */}
        <div className="flex items-center gap-3 bg-white/15 hover:bg-white/20 transition-all px-4 py-2 rounded-2xl border border-white/20 cursor-pointer" onClick={onOpenWishModal}>
          <div className="w-10 h-10 p-1 bg-white rounded-xl shrink-0 overflow-hidden shadow-xs flex items-center justify-center">
            <QRCodeImage size={120} />
          </div>
          <div className="flex flex-col text-left">
            <div className="flex items-center gap-1.5 text-[#ffe088] font-bold text-xs uppercase tracking-wider">
              <QrCode className="w-3.5 h-3.5" />
              <span>Scan to Send Wish</span>
            </div>
            <span className="text-[11px] text-white/90 font-medium">
              Point phone camera at QR code to post blessing live!
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
