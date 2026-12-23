import React, { useState } from 'react';
import { Gift, Heart, RotateCcw } from 'lucide-react';

interface SurpriseGiftProps {
  onRevealHearts: () => void;
}

export const SurpriseGift: React.FC<SurpriseGiftProps> = ({ onRevealHearts }) => {
  const [revealed, setRevealed] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const handleReveal = () => {
    setRevealed(true);
    setBurstKey((prev) => prev + 1);
    onRevealHearts();
  };

  return (
    <section
      id="surprise"
      className="relative z-10 mx-auto max-w-[1040px] scroll-mt-24 px-5 py-20 text-center sm:px-8 lg:py-28"
    >
      <div className="relative mx-auto flex flex-col items-center">
        <p className="text-xs font-medium tracking-[0.22em] text-[#EBBAC2] uppercase">
          A Special Surprise
        </p>

        {!revealed ? (
          <div className="relative mt-6 flex flex-col items-center">
            <h2 className="font-serif-luxury max-w-xl text-balance text-3xl font-semibold italic text-[#FAF2E6] sm:text-4xl">
              I saved one more little glow just for the two of you.
            </h2>

            <button
              type="button"
              onClick={handleReveal}
              className="group relative mt-9 inline-flex min-h-[60px] cursor-pointer items-center gap-3 rounded-xl border border-[#F6D88C]/85 bg-gradient-to-b from-[#F6D88C] via-[#E5B75C] to-[#C28B2E] px-8 py-4 text-base font-semibold text-[#240811] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 sm:px-10 sm:text-lg"
              style={{
                boxShadow:
                  '0 0 30px rgba(229, 183, 92, 0.52), 0 0 68px rgba(235, 186, 194, 0.22), 0 14px 32px rgba(0, 0, 0, 0.55)',
              }}
            >
              <Gift className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:scale-110" />
              <span>Click Here for Your Special Gift ❤️</span>
            </button>
          </div>
        ) : (
          <div
            key={burstKey}
            className="animate-gift-unfold relative mt-8 w-full max-w-2xl overflow-hidden rounded-2xl border-[1.5px] border-[#F6D88C]/75 bg-gradient-to-b from-[#3E1020] via-[#310C18] to-[#240811] px-7 py-12 sm:px-12 sm:py-16"
            style={{
              boxShadow:
                '0 0 46px rgba(229, 183, 92, 0.34), 0 0 96px rgba(235, 186, 194, 0.18), inset 0 0 30px rgba(229, 183, 92, 0.14), 0 24px 60px rgba(0, 0, 0, 0.68)',
            }}
          >
            <div
              className="animate-golden-burst pointer-events-none absolute inset-0 rounded-2xl"
              style={{
                background:
                  'radial-gradient(circle at center, rgba(246, 216, 140, 0.38) 0%, rgba(235, 186, 194, 0.18) 38%, rgba(36, 8, 17, 0) 72%)',
              }}
              aria-hidden="true"
            />

            {/* Delicate corner stars */}
            {[
              'top-5 left-5 h-5 w-5 text-[#F6D88C]/80',
              'top-5 right-5 h-5 w-5 text-[#F6D88C]/80',
              'bottom-5 left-5 h-4 w-4 text-[#EBBAC2]/70',
              'bottom-5 right-5 h-4 w-4 text-[#EBBAC2]/70',
            ].map((cls, i) => (
              <svg
                key={i}
                viewBox="0 0 24 24"
                className={`pointer-events-none absolute ${cls}`}
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z" />
              </svg>
            ))}

            <div className="relative z-10 flex flex-col items-center">
              <Heart
                className="animate-soft-heartbeat mb-5 h-9 w-9 fill-[#EBBAC2] text-[#F7DBE0]"
                style={{ filter: 'drop-shadow(0 0 12px rgba(235, 186, 194, 0.8))' }}
                aria-hidden="true"
              />

              <blockquote className="font-serif-luxury led-text-gold text-balance text-2xl leading-snug font-semibold italic sm:text-4xl">
                “No gift in this world can ever repay what you both have done for me. You are my greatest blessings.”
              </blockquote>

              <div className="my-6 h-[1px] w-24 bg-gradient-to-r from-transparent via-[#F6D88C]/70 to-transparent" />

              <p className="text-xs font-medium tracking-[0.2em] text-[#EBBAC2] uppercase">
                With all my love · Fasiha ❤️
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={onRevealHearts}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#EBBAC2]/45 bg-[#4E1627]/75 px-4 py-2 text-xs font-medium text-[#FAF2E6] transition-colors hover:border-[#F6D88C]"
                >
                  <Heart className="h-3.5 w-3.5 fill-[#EBBAC2] text-[#EBBAC2]" />
                  <span>Send More Hearts</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRevealed(false)}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-[#DFC4C8] transition-colors hover:text-[#F6D88C]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Wrap Gift Again</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
