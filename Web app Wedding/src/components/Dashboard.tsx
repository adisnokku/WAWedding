import React, { useState, useEffect } from 'react';
import { Wish, WeddingDetails } from '../types';
import { ChevronLeft, ChevronRight, Pause, Play, Sparkles, Heart, PlusCircle, X, QrCode } from 'lucide-react';
import { QRCodeImage } from './QRCodeImage';

interface DashboardProps {
  wishes: Wish[];
  details: WeddingDetails;
  onOpenWishModal: () => void;
  onLikeWish: (id: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  wishes,
  details,
  onOpenWishModal,
  onLikeWish,
}) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  // Calculate actual counts directly from wishes list
  const liveWishCount = wishes.length;
  const livePhotoCount = wishes.filter(w => !!w.photoUrl).length;

  // Auto slideshow rotation
  useEffect(() => {
    if (isPaused || wishes.length === 0) return;
    const interval = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % wishes.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused, wishes.length]);

  const currentWish = wishes[currentSlideIndex] || wishes[0];

  const handleNextSlide = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % wishes.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlideIndex((prev) => (prev - 1 + wishes.length) % wishes.length);
  };

  return (
    <main className="w-full min-h-screen pt-24 pb-12 relative bg-[#fff8f8] flex flex-col justify-between overflow-x-hidden">
      {/* Decorative Ambient Background Blobs */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div 
          className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#fce4ec] opacity-50 blur-[120px] mix-blend-multiply animate-pulse" 
          style={{ animationDuration: '8s' }}
        />
        <div 
          className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#ffe088] opacity-30 blur-[150px] mix-blend-multiply animate-pulse" 
          style={{ animationDuration: '12s', animationDelay: '2s' }}
        />
      </div>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-10 flex-1 flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-12">
        {/* Left Host Information Card */}
        <div className="w-full lg:w-[420px] shrink-0 bg-white/70 backdrop-blur-xl p-6 sm:p-8 lg:p-10 rounded-[36px] shadow-sm border border-white/60 flex flex-col justify-between">
          <div>
            <p className="font-sans text-xs font-semibold text-[#735c00] uppercase tracking-[0.2em] mb-2">
              Our Special Day
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#201a1c] leading-[1.1] mb-3">
              Wanwisa & <br />
              Adisorn
            </h1>
            <p className="text-sm text-[#4d4447] leading-relaxed mt-2">
              ยินดีต้อนรับสู่งานแต่งงานของคุณ Wanwisa และคุณ Adisorn (Welcome to our wishboard). Share your love, memories, and blessings.
            </p>

            {/* Stats Counter Bar */}
            <div className="flex items-center gap-8 mt-8 pt-6 border-t border-[#735c00]/10">
              <div className="flex flex-col">
                <span className="font-serif text-3xl font-bold text-[#735c00]">
                  {liveWishCount}
                </span>
                <span className="text-[10px] uppercase font-semibold tracking-widest text-[#4d4447]">
                  Wishes
                </span>
              </div>
              <div className="w-[1px] h-10 bg-[#735c00]/15" />
              <div className="flex flex-col">
                <span className="font-serif text-3xl font-bold text-[#6b5a60]">
                  {livePhotoCount}
                </span>
                <span className="text-[10px] uppercase font-semibold tracking-widest text-[#4d4447]">
                  Photos
                </span>
              </div>
            </div>

            {/* Event Details */}
            <div className="mt-8 pt-6 border-t border-[#735c00]/10 flex flex-col gap-6">
              {/* Date & Location */}
              <div className="flex flex-col gap-1">
                <p className="text-[10px] font-semibold text-[#735c00] uppercase tracking-widest">
                  Date & Location
                </p>
                <p className="text-sm text-[#201a1c] font-semibold">
                  {details.date}
                </p>
                <p className="text-xs text-[#4d4447] leading-normal">
                  {details.location}
                </p>
              </div>

              {/* Schedule */}
              <div className="flex flex-col gap-2">
                <p className="text-[10px] font-semibold text-[#735c00] uppercase tracking-widest">
                  Schedule
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {details.schedules.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-[#6b5a60] w-16">
                        {item.time}
                      </span>
                      <span className="text-xs text-[#4d4447]">
                        {item.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Theme Colors */}
              <div className="flex flex-col gap-2">
                <p className="text-[10px] font-semibold text-[#735c00] uppercase tracking-widest">
                  Theme Colors
                </p>
                <div className="flex gap-2.5">
                  {details.themeColors.map((theme, idx) => (
                    <div 
                      key={idx} 
                      className="w-6 h-6 rounded-full shadow-xs border border-white/80 transition-transform hover:scale-110" 
                      style={{ backgroundColor: theme.color }} 
                      title={theme.name}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Slideshow Canvas Area */}
        <div className="flex-1 w-full flex flex-col items-center justify-center relative min-h-[460px] lg:min-h-[580px]">
          {/* Main Slide Card Container */}
          <div className="w-full max-w-2xl bg-white/80 backdrop-blur-2xl p-6 sm:p-10 lg:p-12 rounded-[40px] shadow-2xl border border-white/80 relative transition-all duration-700 ease-in-out">
            
            {/* Top Indicator / Slide Badge */}
            <div className="flex items-center justify-between mb-6">
              <span className="px-3 py-1 rounded-full bg-[#fce4ec] text-[#76646b] text-[10px] uppercase font-semibold tracking-wider">
                {currentWish.relationship}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPaused(!isPaused)}
                  className="p-1.5 rounded-full hover:bg-black/5 text-[#735c00] transition-colors"
                  title={isPaused ? "Resume Auto Rotation" : "Pause Auto Rotation"}
                >
                  {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                </button>

                <div className="flex items-center gap-1 text-xs text-[#4d4447] font-medium">
                  <span>{currentSlideIndex + 1}</span>
                  <span>/</span>
                  <span>{wishes.length}</span>
                </div>
              </div>
            </div>

            {/* Slide Content Layout */}
            <div className="flex flex-col md:flex-row gap-6 lg:gap-8 items-center">
              {/* Optional Photo Attachment */}
              {currentWish.photoUrl && (
                <div className="w-full md:w-1/2 aspect-[3/4] rounded-2xl overflow-hidden shadow-sm flex-shrink-0 relative group">
                  <img 
                    src={currentWish.photoUrl} 
                    alt={`Memory from ${currentWish.sender}`} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
                </div>
              )}

              {/* Message & Author Info */}
              <div className={`flex flex-col justify-between w-full ${currentWish.photoUrl ? 'md:w-1/2' : 'w-full text-center py-4'}`}>
                <div>
                  <span className="text-[#6b5a60]/20 text-6xl leading-none font-serif block -mb-6">
                    “
                  </span>
                  <p className="font-serif text-lg sm:text-xl lg:text-2xl text-[#201a1c] leading-relaxed italic relative z-10 my-2">
                    {currentWish.message}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#735c00]/10 pt-4">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm shadow-xs"
                      style={{ backgroundColor: currentWish.avatarBgColor || '#fce4ec', color: '#201a1c' }}
                    >
                      {currentWish.avatarLetter || currentWish.sender.charAt(0)}
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="font-semibold text-sm text-[#201a1c]">
                        {currentWish.sender}
                      </span>
                      <span className="text-[11px] text-[#4d4447]">
                        {currentWish.createdAt}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => onLikeWish(currentWish.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#fce4ec]/60 hover:bg-[#fce4ec] text-[#735c00] text-xs font-semibold transition-colors"
                  >
                    <Heart className="w-3.5 h-3.5 fill-[#735c00]" />
                    <span>{currentWish.likes}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Carousel Arrow Controls */}
            <button
              onClick={handlePrevSlide}
              className="absolute left-[-20px] top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-md border border-[#735c00]/20 flex items-center justify-center text-[#735c00] hover:bg-[#fce4ec] transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNextSlide}
              className="absolute right-[-20px] top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-md border border-[#735c00]/20 flex items-center justify-center text-[#735c00] hover:bg-[#fce4ec] transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Embedded Scan QR Code Section Inside Slide Card */}
            <div className="mt-8 pt-6 border-t border-[#735c00]/10 flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#fff8f8]/90 p-4 sm:p-5 rounded-3xl border border-[#735c00]/15 shadow-2xs">
              <div className="flex items-center gap-3.5">
                <div className="w-16 h-16 p-1.5 bg-white rounded-2xl shadow-xs border border-[#735c00]/20 shrink-0 flex items-center justify-center">
                  <QRCodeImage size={180} />
                </div>
                <div className="flex flex-col text-left">
                  <div className="flex items-center gap-1.5">
                    <QrCode className="w-3.5 h-3.5 text-[#735c00]" />
                    <span className="font-serif text-sm font-bold text-[#201a1c]">Scan to Send Your Wish</span>
                  </div>
                  <span className="text-[11px] text-[#4d4447] leading-tight mt-0.5">
                    Scan with smartphone camera or click to write a live blessing for Wanwisa & Adisorn
                  </span>
                </div>
              </div>

              <button
                onClick={onOpenWishModal}
                className="w-full sm:w-auto px-5 py-2.5 bg-[#735c00] hover:bg-[#614e00] text-white font-semibold text-xs uppercase tracking-widest rounded-full transition-all shadow-sm flex items-center justify-center gap-1.5 shrink-0"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Leave a Wish</span>
              </button>
            </div>
          </div>

          {/* Slide Indicator Dots */}
          <div className="flex items-center gap-2 mt-6">
            {wishes.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlideIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === currentSlideIndex 
                    ? 'w-8 bg-[#735c00]' 
                    : 'w-2 bg-[#735c00]/20 hover:bg-[#735c00]/40'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};
