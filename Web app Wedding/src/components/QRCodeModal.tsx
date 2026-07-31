import React from 'react';
import { X, Share2, Download, Copy, Check } from 'lucide-react';
import { QRCodeImage } from './QRCodeImage';

interface QRCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenWishModal: () => void;
}

export const QRCodeModal: React.FC<QRCodeModalProps> = ({
  isOpen,
  onClose,
  onOpenWishModal
}) => {
  const [copied, setCopied] = React.useState(false);

  if (!isOpen) return null;

  const currentUrl = window.location.href;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div 
        className="relative w-full max-w-sm bg-[#ffffff] p-8 rounded-[36px] shadow-2xl border border-white/80 text-center flex flex-col items-center gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-black/5 text-[#4d4447] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col gap-1 mt-2">
          <span className="font-serif text-2xl font-bold text-[#201a1c]">Scan to Send Your Wish</span>
          <p className="text-xs text-[#735c00] font-semibold tracking-wider uppercase">Wanwisa & Adisorn</p>
        </div>

        {/* QR Frame */}
        <div className="w-52 h-52 p-3 bg-white rounded-3xl shadow-md border border-[#735c00]/20 flex items-center justify-center relative group">
          <QRCodeImage size={350} />
        </div>

        <p className="text-xs text-[#4d4447] leading-relaxed max-w-xs">
          Point your smartphone camera at the QR code to open the live wishboard directly on your device.
        </p>

        {/* Copy Link & Direct Wish Actions */}
        <div className="w-full flex flex-col gap-2.5 pt-2">
          <button
            onClick={() => {
              onClose();
              onOpenWishModal();
            }}
            className="w-full py-3 bg-[#735c00] text-white font-semibold text-xs uppercase tracking-widest rounded-full hover:bg-[#614e00] transition-all shadow-sm"
          >
            Leave a Wish Now
          </button>

          <button
            onClick={handleCopyLink}
            className="w-full py-2.5 bg-[#fff8f8] border border-[#735c00]/20 text-[#735c00] font-semibold text-xs uppercase tracking-wider rounded-full hover:bg-[#fce4ec] transition-all flex items-center justify-center gap-2"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            {copied ? "Link Copied!" : "Copy Wishboard Link"}
          </button>
        </div>
      </div>
    </div>
  );
};
