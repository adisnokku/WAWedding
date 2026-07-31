import React, { useState } from 'react';
import { Wish } from './types';
import { INITIAL_WEDDING_DETAILS, INITIAL_WISHES } from './data/mockWishes';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { GalleryView } from './components/GalleryView';
import { PresenterMode } from './components/PresenterMode';
import { LeaveWishModal } from './components/LeaveWishModal';
import { QRCodeModal } from './components/QRCodeModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<'reception-dashboard' | 'guest-submission' | 'gallery'>('reception-dashboard');
  const [wishes, setWishes] = useState<Wish[]>(INITIAL_WISHES);
  const [isWishModalOpen, setIsWishModalOpen] = useState(false);
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [isPresenterMode, setIsPresenterMode] = useState(false);

  // Handle adding a new wish
  const handleAddWish = (newWishData: Omit<Wish, 'id' | 'createdAt' | 'likes'>) => {
    const newWish: Wish = {
      ...newWishData,
      id: `wish-${Date.now()}`,
      createdAt: 'Just now',
      likes: 1,
    };
    // Prepend new wish so it immediately appears first in slideshow and gallery
    setWishes((prev) => [newWish, ...prev]);
  };

  // Handle liking a wish
  const handleLikeWish = (id: string) => {
    setWishes((prev) =>
      prev.map((w) => (w.id === id ? { ...w, likes: w.likes + 1 } : w))
    );
  };

  const handleOpenWishModal = () => {
    setIsQRModalOpen(false);
    setIsWishModalOpen(true);
  };

  const handleOpenQRModal = () => {
    setIsWishModalOpen(false);
    setIsQRModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#fff8f8] font-sans text-[#201a1c] selection:bg-[#fce4ec] selection:text-[#735c00]">
      {/* Top Fixed Navigation Header */}
      {!isPresenterMode && (
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenWishModal={handleOpenWishModal}
          onOpenQRModal={handleOpenQRModal}
          isPresenterMode={isPresenterMode}
          togglePresenterMode={() => setIsPresenterMode(!isPresenterMode)}
        />
      )}

      {/* Main View Area */}
      {isPresenterMode ? (
        <PresenterMode
          wishes={wishes}
          details={INITIAL_WEDDING_DETAILS}
          onExit={() => setIsPresenterMode(false)}
          onLikeWish={handleLikeWish}
          onOpenWishModal={handleOpenWishModal}
        />
      ) : (
        <>
          {activeTab === 'reception-dashboard' && (
            <Dashboard
              wishes={wishes}
              details={INITIAL_WEDDING_DETAILS}
              onOpenWishModal={handleOpenWishModal}
              onLikeWish={handleLikeWish}
            />
          )}

          {activeTab === 'gallery' && (
            <GalleryView
              wishes={wishes}
              onOpenWishModal={handleOpenWishModal}
              onLikeWish={handleLikeWish}
            />
          )}

          {activeTab === 'guest-submission' && (
            <Dashboard
              wishes={wishes}
              details={INITIAL_WEDDING_DETAILS}
              onOpenWishModal={handleOpenWishModal}
              onLikeWish={handleLikeWish}
            />
          )}
        </>
      )}

      {/* Modals */}
      <LeaveWishModal
        isOpen={isWishModalOpen}
        onClose={() => setIsWishModalOpen(false)}
        onSubmitWish={handleAddWish}
      />

      <QRCodeModal
        isOpen={isQRModalOpen}
        onClose={() => setIsQRModalOpen(false)}
        onOpenWishModal={() => {
          setIsQRModalOpen(false);
          setIsWishModalOpen(true);
        }}
      />
    </div>
  );
}
