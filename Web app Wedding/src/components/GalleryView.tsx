import React, { useState } from 'react';
import { Wish, RelationshipTag } from '../types';
import { Search, Heart, Image as ImageIcon, Filter, Sparkles, Pin, PlusCircle, Maximize2, X } from 'lucide-react';

interface GalleryViewProps {
  wishes: Wish[];
  onOpenWishModal: () => void;
  onLikeWish: (id: string) => void;
}

export const GalleryView: React.FC<GalleryViewProps> = ({
  wishes,
  onOpenWishModal,
  onLikeWish
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [activePhotoModal, setActivePhotoModal] = useState<Wish | null>(null);

  const tagsList = ['All', 'With Photos', 'Family', 'Friends', 'Colleague', 'Loved Ones', 'VIP'];

  const filteredWishes = wishes.filter((wish) => {
    const matchesSearch = 
      wish.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
      wish.message.toLowerCase().includes(searchQuery.toLowerCase());

    if (selectedTag === 'All') return matchesSearch;
    if (selectedTag === 'With Photos') return matchesSearch && !!wish.photoUrl;
    return matchesSearch && wish.relationship === selectedTag;
  });

  return (
    <main className="w-full min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-[#fff8f8]">
      {/* Gallery Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 border-b border-[#735c00]/10 pb-8">
        <div>
          <span className="text-xs uppercase font-semibold text-[#735c00] tracking-[0.2em]">
            Memory Collection
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#201a1c] mt-1">
            Blessing & Memory Gallery
          </h1>
          <p className="text-xs sm:text-sm text-[#4d4447] mt-1">
            Explore wishes, heartfelt notes, and photos shared by loved ones for Wanwisa & Adisorn.
          </p>
        </div>

        <button
          onClick={onOpenWishModal}
          className="self-start md:self-auto flex items-center gap-2 px-6 py-3 bg-[#735c00] hover:bg-[#614e00] text-white rounded-full font-semibold text-xs uppercase tracking-widest shadow-md transition-all"
        >
          <PlusCircle className="w-4 h-4" />
          Leave a Wish
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-8">
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#735c00]" />
          <input
            type="text"
            placeholder="Search guest name or message..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white border border-[#735c00]/20 text-xs text-[#201a1c] focus:border-[#735c00] outline-none shadow-2xs"
          />
        </div>

        {/* Filter Tags */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          {tagsList.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
                selectedTag === tag
                  ? 'bg-[#735c00] text-white border-[#735c00] shadow-xs'
                  : 'bg-white text-[#4d4447] border-[#735c00]/20 hover:border-[#735c00]'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Wish Cards */}
      {filteredWishes.length === 0 ? (
        <div className="text-center py-20 bg-white/60 rounded-3xl border border-[#735c00]/10">
          <Sparkles className="w-10 h-10 text-[#735c00]/40 mx-auto mb-3" />
          <h3 className="font-serif text-xl font-bold text-[#201a1c]">No wishes found</h3>
          <p className="text-xs text-[#4d4447] mt-1">Try adjusting your filter or search query.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWishes.map((wish) => (
            <div
              key={wish.id}
              className="group bg-white rounded-3xl p-6 shadow-xs hover:shadow-md border border-[#735c00]/15 transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
            >
              {wish.isPinned && (
                <div className="absolute top-3 right-3 flex items-center gap-1 bg-[#ffe088] text-[#574500] px-2.5 py-0.5 rounded-full text-[10px] font-semibold">
                  <Pin className="w-3 h-3" />
                  <span>Featured</span>
                </div>
              )}

              <div>
                {/* Relationship Tag */}
                <span className="inline-block px-3 py-1 rounded-full bg-[#fce4ec] text-[#76646b] text-[10px] uppercase font-semibold tracking-wider mb-4">
                  {wish.relationship}
                </span>

                {/* Optional Image */}
                {wish.photoUrl && (
                  <div 
                    onClick={() => setActivePhotoModal(wish)}
                    className="relative w-full h-48 rounded-2xl overflow-hidden mb-4 cursor-pointer group/img"
                  >
                    <img
                      src={wish.photoUrl}
                      alt={`Photo by ${wish.sender}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center text-white">
                      <Maximize2 className="w-6 h-6" />
                    </div>
                  </div>
                )}

                {/* Message Body */}
                <p className="font-serif text-base text-[#201a1c] leading-relaxed italic mb-4">
                  "{wish.message}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-[#735c00]/10 mt-2">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-9 h-9 rounded-full flex items-center justify-center font-semibold text-xs shadow-xs"
                    style={{ backgroundColor: wish.avatarBgColor || '#fce4ec', color: '#201a1c' }}
                  >
                    {wish.avatarLetter || wish.sender.charAt(0)}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-semibold text-xs text-[#201a1c]">{wish.sender}</span>
                    <span className="text-[10px] text-[#4d4447]">{wish.createdAt}</span>
                  </div>
                </div>

                <button
                  onClick={() => onLikeWish(wish.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#fce4ec]/50 hover:bg-[#fce4ec] text-[#735c00] text-xs font-semibold transition-colors"
                >
                  <Heart className="w-3.5 h-3.5 fill-[#735c00]" />
                  <span>{wish.likes}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lightbox Photo Preview Modal */}
      {activePhotoModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
          onClick={() => setActivePhotoModal(null)}
        >
          <div 
            className="relative max-w-3xl w-full bg-[#fff8f8] rounded-3xl p-6 sm:p-8 border border-white/40 shadow-2xl overflow-hidden flex flex-col md:flex-row gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActivePhotoModal(null)}
              className="absolute top-4 right-4 bg-white/80 p-2 rounded-full text-[#201a1c] hover:bg-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-full md:w-1/2 h-64 md:h-auto rounded-2xl overflow-hidden bg-black/5 flex items-center justify-center">
              <img
                src={activePhotoModal.photoUrl}
                alt={`Photo by ${activePhotoModal.sender}`}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="w-full md:w-1/2 flex flex-col justify-between pt-2">
              <div>
                <span className="px-3 py-1 rounded-full bg-[#fce4ec] text-[#76646b] text-[10px] uppercase font-semibold tracking-wider">
                  {activePhotoModal.relationship}
                </span>
                <p className="font-serif text-xl text-[#201a1c] leading-relaxed italic my-4">
                  "{activePhotoModal.message}"
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-[#735c00]/10 pt-4">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm shadow-xs"
                    style={{ backgroundColor: activePhotoModal.avatarBgColor || '#fce4ec', color: '#201a1c' }}
                  >
                    {activePhotoModal.avatarLetter || activePhotoModal.sender.charAt(0)}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-semibold text-sm text-[#201a1c]">{activePhotoModal.sender}</span>
                    <span className="text-xs text-[#4d4447]">{activePhotoModal.createdAt}</span>
                  </div>
                </div>

                <button
                  onClick={() => onLikeWish(activePhotoModal.id)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#735c00] text-white text-xs font-semibold shadow-xs"
                >
                  <Heart className="w-4 h-4 fill-white" />
                  <span>{activePhotoModal.likes}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
