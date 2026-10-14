import React from 'react';
import { X, Heart } from 'lucide-react';

interface ArtworkModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ArtworkModal: React.FC<ArtworkModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in">
      <div className="relative max-w-4xl w-full bg-stone-900 border border-stone-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-white/80 hover:text-white bg-black/50 hover:bg-black/70 rounded-full transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-full relative aspect-[16/10] bg-black">
          <img
            src="/assets/therapy_hero_unity_1791733846958-C1e4Lq0W.jpg"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/therapy_hero_unity.jpg';
            }}
            alt="The Circle of Healing"
            className="w-full h-full object-contain"
          />
        </div>

        <div className="p-6 bg-stone-900 text-white space-y-2">
          <div className="flex items-center gap-2 text-xs text-amber-400 font-bold uppercase tracking-wider">
            <Heart className="w-4 h-4 fill-amber-400" />
            <span>The Circle of Healing • Clinical Meditation Asset</span>
          </div>
          <h3 className="text-xl font-serif font-bold text-white">
            Mutual Human Connection & Shared Solace
          </h3>
          <p className="text-xs sm:text-sm text-stone-300 leading-relaxed font-sans">
            &ldquo;Every hand joined signifies that courage begins when we lean on one another. You don’t have to suffer in isolation. In this space, your feelings are valid, witnessed, and held without judgment.&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
};
