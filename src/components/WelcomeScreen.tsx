import React, { useState } from 'react';
import { Heart, Music } from 'lucide-react';
import { FAMILY_ILLUSTRATION, FLORAL_ISLAMIC_MAROON_BG } from '../data/defaults';

interface WelcomeScreenProps {
  familyPhoto?: string;
  onEnter: (startMusic: boolean) => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ familyPhoto, onEnter }) => {
  const [exiting, setExiting] = useState(false);

  const handleOpen = (withMusic: boolean) => {
    if (exiting) return;
    setExiting(true);
    window.setTimeout(() => {
      onEnter(withMusic);
    }, 580);
  };

  return (
    <div
      className={`fixed inset-0 z-[70] flex flex-col items-center justify-center overflow-y-auto overflow-x-hidden px-5 py-8 text-center transition-all sm:px-8 ${
        exiting ? 'animate-welcome-exit pointer-events-none' : ''
      }`}
      style={{ backgroundColor: '#240811' }}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome screen for Ammi and Abu"
    >
      {/* Royal Floral Islamic Maroon Background */}
      <img
        src={FLORAL_ISLAMIC_MAROON_BG}
        alt=""
        referrerPolicy="no-referrer"
        className="pointer-events-none fixed inset-0 h-full w-full object-cover opacity-80"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 62% at 50% 45%, rgba(43, 10, 20, 0.56) 0%, rgba(30, 6, 13, 0.78) 65%, rgba(20, 4, 9, 0.9) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center py-4">
        {/* Bismillah Calligraphy */}
        <p
          className="font-arabic text-xl text-[#F6D88C] sm:text-2xl"
          dir="rtl"
          lang="ar"
          style={{ textShadow: '0 0 18px rgba(246, 216, 140, 0.5)' }}
        >
          بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
        </p>

        {/* Original Loving Family Illustration Crest */}
        <div
          className="relative mt-5 w-44 overflow-hidden rounded-t-[90px] rounded-b-xl border-2 border-[#E5B75C]/70 bg-[#FAF2E6] p-1.5 sm:w-56"
          style={{
            boxShadow:
              '0 0 36px rgba(229, 183, 92, 0.34), 0 16px 36px rgba(0, 0, 0, 0.5)',
          }}
        >
          <div className="overflow-hidden rounded-t-[82px] rounded-b-lg">
            <img
              src={familyPhoto || FAMILY_ILLUSTRATION}
              alt={familyPhoto ? 'Uploaded family photo' : 'Loving family illustration of Ammi, Abu, and daughter'}
              referrerPolicy="no-referrer"
              className="aspect-[4/3] w-full object-cover object-top"
            />
          </div>
        </div>

        <p className="mt-5 flex items-center gap-2 text-xs font-medium tracking-[0.24em] text-[#EBBAC2] uppercase">
          <Heart className="animate-soft-heartbeat h-3.5 w-3.5 fill-[#EBBAC2] text-[#F7DBE0]" aria-hidden="true" />
          <span>A Keepsake Gift From Fasiha</span>
          <Heart className="animate-soft-heartbeat h-3.5 w-3.5 fill-[#EBBAC2] text-[#F7DBE0]" aria-hidden="true" />
        </p>

        <h1 className="font-serif-luxury led-text-gold mt-2 text-balance text-4xl leading-[1.12] font-semibold tracking-tight sm:text-6xl">
          Welcome, Ammi &amp; Abu
        </h1>

        <p className="font-serif-luxury mt-3 max-w-lg text-balance text-xl leading-relaxed italic text-[#FAF0E0] sm:text-2xl">
          “Dear Ammi and Abu, this little surprise is made with all my love.”
        </p>

        <p className="mt-2 max-w-md text-xs leading-relaxed text-[#E7CCD0] sm:text-sm">
          To the two most special people in my life — thank you for being my home, my strength, and my greatest blessings.
        </p>

        {/* Action Buttons */}
        <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
          <button
            type="button"
            onClick={() => handleOpen(true)}
            className="inline-flex min-h-[50px] cursor-pointer items-center gap-2.5 rounded-xl border border-[#F6D88C]/85 bg-gradient-to-b from-[#F6D88C] via-[#E5B75C] to-[#C28E33] px-7 py-3 text-sm font-semibold whitespace-nowrap text-[#240811] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 sm:text-base"
            style={{
              boxShadow:
                '0 0 28px rgba(229, 183, 92, 0.48), 0 12px 28px rgba(0, 0, 0, 0.5)',
            }}
          >
            <Music className="h-4 w-4 shrink-0" />
            <span>Open Gift With Music ❤️</span>
          </button>

          <button
            type="button"
            onClick={() => handleOpen(false)}
            className="inline-flex min-h-[50px] cursor-pointer items-center gap-2 rounded-xl border border-[#EBBAC2]/50 bg-[#3B0F1D]/78 px-6 py-3 text-sm font-medium whitespace-nowrap text-[#FAF2E6] transition-colors hover:border-[#F6D88C]/75 hover:bg-[#4E1627]"
          >
            <span>Enter Silently</span>
          </button>
        </div>
      </div>
    </div>
  );
};
