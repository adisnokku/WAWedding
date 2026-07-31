import React from 'react';
import { Presentation, QrCode, PlusCircle, Sparkles } from 'lucide-react';

interface HeaderProps {
  activeTab: 'reception-dashboard' | 'guest-submission' | 'gallery';
  setActiveTab: (tab: 'reception-dashboard' | 'guest-submission' | 'gallery') => void;
  onOpenWishModal: () => void;
  onOpenQRModal: () => void;
  isPresenterMode: boolean;
  togglePresenterMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenWishModal,
  onOpenQRModal,
  isPresenterMode,
  togglePresenterMode,
}) => {
  return (
    <header className="fixed top-0 w-full z-50 bg-[#fff8f8]/85 backdrop-blur-xl border-b border-[#735c00]/10 shadow-[0_1px_12px_rgba(115,92,0,0.06)] transition-all duration-300">
      <div className="h-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo & Monogram */}
        <div 
          onClick={() => setActiveTab('reception-dashboard')}
          className="flex items-center gap-3.5 cursor-pointer group"
        >
          <img 
            alt="WA Monogram Logo" 
            className="h-12 md:h-14 w-auto object-contain transition-transform group-hover:scale-105" 
            src="https://lh3.googleusercontent.com/aida/AP1WRLuttyrSk9Pa5X7-6IXLyN-Dss32QDlp2p1VPBdKwruuQsi2ZhONDG7nEct04ZrDLqpWE13oMIfygXRbx9XrNioXFIweUk6navcVev0nPwF9RvemXQvGt_bPM7dg4W_gU2uAG5GwHrggAI9dsekQywObeN30ymujEm0qJ-kZVi3T9HyKKwlz4dZZhTlyHuUUxCbh5wVe-REyYJDxYvfBMuwKp2qenchMQgzjJ4nPmAJnepXGOrAqVoGzqd8Z"
          />
          <div className="flex flex-col">
            <span className="font-serif text-xl md:text-2xl font-semibold text-[#735c00] tracking-tight group-hover:text-[#6b5a60] transition-colors">
              Everlasting Wishboard
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#735c00]/70 font-semibold -mt-1 hidden sm:block">
              Wanwisa & Adisorn
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
          <button
            onClick={() => setActiveTab('reception-dashboard')}
            className={`text-xs uppercase tracking-[0.2em] font-semibold transition-all py-2 border-b-2 ${
              activeTab === 'reception-dashboard'
                ? 'border-[#735c00] text-[#735c00]'
                : 'border-transparent text-[#4d4447] hover:text-[#735c00]'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => {
              setActiveTab('guest-submission');
              onOpenWishModal();
            }}
            className={`text-xs uppercase tracking-[0.2em] font-semibold transition-all py-2 border-b-2 ${
              activeTab === 'guest-submission'
                ? 'border-[#735c00] text-[#735c00]'
                : 'border-transparent text-[#4d4447] hover:text-[#735c00]'
            }`}
          >
            Leave a Wish
          </button>
          <button
            onClick={() => setActiveTab('gallery')}
            className={`text-xs uppercase tracking-[0.2em] font-semibold transition-all py-2 border-b-2 ${
              activeTab === 'gallery'
                ? 'border-[#735c00] text-[#735c00]'
                : 'border-transparent text-[#4d4447] hover:text-[#735c00]'
            }`}
          >
            Gallery
          </button>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Presenter Mode Toggle */}
          <button
            onClick={togglePresenterMode}
            title={isPresenterMode ? "Exit Stage Presenter Mode" : "Start Live Stage Presenter View"}
            className={`p-2.5 rounded-full transition-all flex items-center gap-1.5 text-xs font-medium border ${
              isPresenterMode
                ? 'bg-[#735c00] text-white border-[#735c00] shadow-md'
                : 'bg-white/80 hover:bg-[#fce4ec] text-[#735c00] border-[#735c00]/20'
            }`}
          >
            <Presentation className="w-4 h-4" />
            <span className="hidden lg:inline">{isPresenterMode ? "Stage View" : "Presenter"}</span>
          </button>

          {/* QR Code Action */}
          <button
            onClick={onOpenQRModal}
            title="Scan QR Code to Wish"
            className="p-2.5 rounded-full bg-white/80 hover:bg-[#fce4ec] text-[#735c00] border border-[#735c00]/20 transition-all shadow-xs"
          >
            <QrCode className="w-4 h-4" />
          </button>

          {/* Leave a Wish Button */}
          <button
            onClick={onOpenWishModal}
            className="flex items-center gap-2 px-4 py-2 bg-[#735c00] text-white rounded-full hover:bg-[#614e00] transition-all shadow-sm hover:shadow-md text-xs uppercase tracking-widest font-semibold"
          >
            <PlusCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Leave a Wish</span>
          </button>
        </div>
      </div>

      {/* Mobile Bar Navigation */}
      <div className="flex md:hidden border-t border-[#735c00]/10 bg-[#fff8f8]/95 justify-around py-2">
        <button
          onClick={() => setActiveTab('reception-dashboard')}
          className={`text-[11px] uppercase tracking-wider font-semibold px-3 py-1 rounded-full ${
            activeTab === 'reception-dashboard' ? 'bg-[#735c00] text-white' : 'text-[#4d4447]'
          }`}
        >
          Dashboard
        </button>
        <button
          onClick={() => {
            setActiveTab('guest-submission');
            onOpenWishModal();
          }}
          className={`text-[11px] uppercase tracking-wider font-semibold px-3 py-1 rounded-full ${
            activeTab === 'guest-submission' ? 'bg-[#735c00] text-white' : 'text-[#4d4447]'
          }`}
        >
          Leave Wish
        </button>
        <button
          onClick={() => setActiveTab('gallery')}
          className={`text-[11px] uppercase tracking-wider font-semibold px-3 py-1 rounded-full ${
            activeTab === 'gallery' ? 'bg-[#735c00] text-white' : 'text-[#4d4447]'
          }`}
        >
          Gallery
        </button>
      </div>
    </header>
  );
};
