import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { FrameId, LetterPhotoConfig, LightingMode } from '../types/keepsake';
import { AcrylicFrame } from './AcrylicFrame';

interface FrameLightboxProps {
  frameId: FrameId | null;
  mamaLetters: LetterPhotoConfig[];
  dadLetters: LetterPhotoConfig[];
  lightingMode: LightingMode;
  onChangeLighting: (mode: LightingMode) => void;
  onClose: () => void;
}

const LIGHT_MODES: { id: LightingMode; label: string }[] = [
  { id: 'gold', label: 'Warm Gold' },
  { id: 'white', label: 'Warm White' },
  { id: 'rose', label: 'Soft Rose' },
  { id: 'candle', label: 'Soft Candle' },
  { id: 'off', label: 'Light Off' },
];

export const FrameLightbox: React.FC<FrameLightboxProps> = ({
  frameId,
  mamaLetters,
  dadLetters,
  lightingMode,
  onChangeLighting,
  onClose,
}) => {
  useEffect(() => {
    if (!frameId) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [frameId, onClose]);

  if (!frameId) return null;

  const isMama = frameId === 'mama';

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#18050B]/95 p-4 backdrop-blur-md sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={isMama ? 'MAMA LED frame close-up' : 'DAD LED frame close-up'}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 z-50 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E5B75C]/40 bg-[#310C18]/90 text-[#FAF2E6] transition-colors hover:border-[#F6D88C] hover:text-[#FFF8EE]"
        aria-label="Close close-up view"
      >
        <X className="h-5 w-5" />
      </button>

      <div
        className="flex w-full max-w-3xl flex-col items-center gap-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Lighting mode selector inside close-up viewer */}
        <div className="flex flex-wrap items-center justify-center gap-1 rounded-lg border border-[#E5B75C]/25 bg-[#2E0B16]/90 p-1">
          {LIGHT_MODES.map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => onChangeLighting(mode.id)}
              className={`min-h-[36px] cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                lightingMode === mode.id
                  ? 'bg-[#E5B75C] text-[#240811]'
                  : 'text-[#EBD6D8] hover:text-[#FFF8EE]'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>

        <AcrylicFrame
          frameId={frameId}
          titleLabel={isMama ? 'MAMA' : 'DAD'}
          letters={isMama ? mamaLetters : dadLetters}
          headlineText={
            isMama
              ? 'To the best Mom in the world.'
              : 'To the best Dad in the world.'
          }
          signatureText="Love from Fasiha ❤️"
          lightingMode={lightingMode}
          compactControls
          isLightbox
        />

        <p className="font-serif-luxury text-center text-base italic text-[#F0D9C8]">
          {isMama
            ? 'Illuminated with endless love for Ammi · From Fasiha ❤️'
            : 'Illuminated with endless love for Abu · From Fasiha ❤️'}
        </p>
      </div>
    </div>
  );
};
