import React, { useState } from 'react';
import { X, Heart, Image as ImageIcon, Sparkles, Upload, CheckCircle2, QrCode, Copy, Check } from 'lucide-react';
import { RelationshipTag, Wish } from '../types';
import { PRESET_BLESSINGS } from '../data/mockWishes';
import { QRCodeImage } from './QRCodeImage';

interface LeaveWishModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitWish: (newWish: Omit<Wish, 'id' | 'createdAt' | 'likes'>) => void;
}

const TAG_OPTIONS: { tag: RelationshipTag; label: string; color: string }[] = [
  { tag: 'Family', label: 'Family', color: 'bg-[#fce4ec] text-[#76646b]' },
  { tag: 'Friends', label: 'Friends', color: 'bg-[#ffe088] text-[#574500]' },
  { tag: 'Colleague', label: 'Colleague', color: 'bg-[#efe9e2] text-[#494642]' },
  { tag: 'Loved Ones', label: 'Loved Ones', color: 'bg-[#f4dce4] text-[#25181e]' },
  { tag: 'VIP', label: 'VIP Guest', color: 'bg-[#d7c1c8] text-[#201a1c]' }
];

export const LeaveWishModal: React.FC<LeaveWishModalProps> = ({
  isOpen,
  onClose,
  onSubmitWish
}) => {
  const [sender, setSender] = useState('');
  const [relationship, setRelationship] = useState<RelationshipTag>('Friends');
  const [message, setMessage] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showQRMobile, setShowQRMobile] = useState(false);

  if (!isOpen) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPreviewImage(result);
        setPhotoUrl(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSelectPreset = (preset: string) => {
    setMessage(preset);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sender.trim() || !message.trim()) return;

    const avatarColors = ['#FED65B', '#fce4ec', '#e7e2db', '#d7c1c8', '#81C784', '#FFAB91'];
    const randomBg = avatarColors[Math.floor(Math.random() * avatarColors.length)];

    onSubmitWish({
      sender: sender.trim(),
      relationship,
      message: message.trim(),
      photoUrl: photoUrl.trim() || undefined,
      avatarLetter: sender.trim().charAt(0).toUpperCase(),
      avatarBgColor: randomBg
    });

    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setSender('');
      setMessage('');
      setPhotoUrl('');
      setPreviewImage(null);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div 
        className="relative w-full max-w-4xl bg-[#fff8f8] rounded-[32px] shadow-2xl border border-white/60 overflow-hidden flex flex-col my-auto max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-[#735c00]/10 bg-gradient-to-r from-[#fce4ec]/40 via-white to-[#fff8f8]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#ffe088] flex items-center justify-center text-[#735c00] shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#201a1c]">Send Your Wish & QR Code</h2>
              <p className="text-xs text-[#4d4447]">Wanwisa & Adisorn Wedding Wishboard</p>
            </div>
          </div>
          
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-black/5 text-[#4d4447] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content - Dual Column (QR Side + Form) */}
        {isSuccess ? (
          <div className="p-12 flex flex-col items-center justify-center text-center gap-4 my-auto">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#201a1c]">Thank You!</h3>
            <p className="text-sm text-[#4d4447] max-w-xs">
              Your blessing has been posted to Wanwisa & Adisorn's live wishboard!
            </p>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row overflow-y-auto flex-1">
            
            {/* Embedded QR Code Section (Left Side on Desktop, Top/Collapsible on Mobile) */}
            <div className="w-full md:w-72 bg-gradient-to-b from-[#fff8f8] to-[#fce4ec]/30 p-6 border-b md:border-b-0 md:border-r border-[#735c00]/10 flex flex-col items-center text-center justify-between gap-5 shrink-0">
              <div className="flex flex-col items-center gap-3 w-full">
                <div className="flex items-center gap-2 px-3 py-1 bg-[#ffe088]/80 text-[#574500] rounded-full text-[11px] font-bold uppercase tracking-wider">
                  <QrCode className="w-3.5 h-3.5" />
                  <span>Scan to Share</span>
                </div>

                {/* Mobile Toggle Button */}
                <button
                  type="button"
                  onClick={() => setShowQRMobile(!showQRMobile)}
                  className="md:hidden text-xs text-[#735c00] underline font-semibold"
                >
                  {showQRMobile ? "Hide QR Code" : "Show QR Code to Scan"}
                </button>

                {/* QR Container */}
                <div className={`w-full flex flex-col items-center ${showQRMobile ? 'block' : 'hidden md:flex'}`}>
                  <div className="w-44 h-44 p-2.5 bg-white rounded-2xl shadow-sm border border-[#735c00]/20 flex items-center justify-center overflow-hidden my-2">
                    <QRCodeImage size={300} />
                  </div>

                  <p className="text-[11px] text-[#4d4447] leading-relaxed max-w-[200px] mt-1">
                    Point camera at QR code to open wishboard on phone or share with table guests.
                  </p>

                  {/* Copy Link Action */}
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="mt-3 w-full py-2 px-3 bg-white border border-[#735c00]/20 text-[#735c00] font-semibold text-[11px] uppercase tracking-wider rounded-full hover:bg-[#fce4ec] transition-all flex items-center justify-center gap-1.5 shadow-2xs"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? "Link Copied!" : "Copy Wish Link"}</span>
                  </button>
                </div>
              </div>

              <div className="hidden md:block text-[10px] text-[#735c00]/70 uppercase tracking-widest font-semibold pt-4 border-t border-[#735c00]/10 w-full">
                Wanwisa & Adisorn 2026
              </div>
            </div>

            {/* Wish Submission Form Section (Right Side) */}
            <form onSubmit={handleSubmit} className="flex-1 p-6 sm:p-8 space-y-6 overflow-y-auto">
              {/* Guest Name */}
              <div>
                <label className="block text-xs uppercase tracking-widest font-semibold text-[#735c00] mb-2">
                  Your Name / Family Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Auntie May or Natcha & Pawat"
                  value={sender}
                  onChange={(e) => setSender(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-white border border-[#735c00]/20 focus:border-[#735c00] focus:ring-2 focus:ring-[#735c00]/20 text-sm outline-none transition-all"
                />
              </div>

              {/* Relationship Tag */}
              <div>
                <label className="block text-xs uppercase tracking-widest font-semibold text-[#735c00] mb-2">
                  Relationship
                </label>
                <div className="flex flex-wrap gap-2">
                  {TAG_OPTIONS.map((item) => (
                    <button
                      key={item.tag}
                      type="button"
                      onClick={() => setRelationship(item.tag)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all border ${
                        relationship === item.tag
                          ? 'bg-[#735c00] text-white border-[#735c00] shadow-sm scale-105'
                          : 'bg-white text-[#4d4447] border-[#735c00]/20 hover:border-[#735c00]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preset Blessing Helper */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs uppercase tracking-widest font-semibold text-[#735c00]">
                    Your Blessing Message *
                  </label>
                  <span className="text-[11px] text-[#735c00]/80 font-medium italic">Tap a preset blessing to fill</span>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  {PRESET_BLESSINGS.map((preset, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleSelectPreset(preset)}
                      className="text-left text-xs px-3 py-1.5 rounded-xl bg-white/80 hover:bg-[#fce4ec] border border-[#735c00]/15 text-[#201a1c] transition-colors truncate max-w-full"
                    >
                      ✨ {preset.length > 35 ? preset.slice(0, 35) + '...' : preset}
                    </button>
                  ))}
                </div>

                <textarea
                  required
                  rows={4}
                  placeholder="Write your heartfelt wish for Wanwisa & Adisorn..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-white border border-[#735c00]/20 focus:border-[#735c00] focus:ring-2 focus:ring-[#735c00]/20 text-sm outline-none transition-all resize-none leading-relaxed"
                />
              </div>

              {/* Photo Attachment */}
              <div>
                <label className="block text-xs uppercase tracking-widest font-semibold text-[#735c00] mb-2">
                  Attach a Photo Memory (Optional)
                </label>
                
                <div className="space-y-3">
                  {/* File Upload Trigger */}
                  <div className="flex items-center gap-3">
                    <label className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-white border border-dashed border-[#735c00]/40 rounded-2xl cursor-pointer hover:bg-[#fce4ec]/30 transition-all text-xs font-semibold text-[#735c00]">
                      <Upload className="w-4 h-4" />
                      <span>Upload from Device</span>
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handlePhotoUpload} 
                        className="hidden" 
                      />
                    </label>
                  </div>

                  {/* Direct Image URL input */}
                  <input
                    type="url"
                    placeholder="Or paste an image URL (e.g. https://...)"
                    value={photoUrl}
                    onChange={(e) => {
                      setPhotoUrl(e.target.value);
                      setPreviewImage(e.target.value);
                    }}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#735c00]/20 text-xs text-[#201a1c] outline-none"
                  />

                  {/* Preview Thumbnail */}
                  {previewImage && (
                    <div className="relative w-28 h-28 rounded-2xl overflow-hidden border border-[#735c00]/30 shadow-xs group">
                      <img src={previewImage} alt="Uploaded memory" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => {
                          setPreviewImage(null);
                          setPhotoUrl('');
                        }}
                        className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-1 hover:bg-black"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Modal Submit Footer */}
              <div className="pt-4 border-t border-[#735c00]/10 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-full text-xs uppercase tracking-widest font-semibold text-[#4d4447] hover:bg-black/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-3 bg-[#735c00] hover:bg-[#614e00] text-white rounded-full font-semibold text-xs uppercase tracking-widest shadow-md hover:shadow-lg transition-all"
                >
                  <Heart className="w-4 h-4 fill-white/20" />
                  Post Wish to Board
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
