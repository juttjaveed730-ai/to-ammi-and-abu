import React from 'react';
import { ArrowUp, Heart, RotateCcw } from 'lucide-react';

interface FinalSurpriseProps {
  onSendHearts: () => void;
  onReplayWelcome: () => void;
}

const GRATITUDE_PILLARS = [
  {
    title: 'For Every Sacrifice',
    text: 'All the quiet efforts, sleepless nights, and comfort you gave without ever asking for thanks.',
  },
  {
    title: 'For Every Prayer',
    text: 'Every silent dua whispered for my happiness, protection, peace, and future.',
  },
  {
    title: 'For Your Endless Love',
    text: 'For loving me unconditionally, forgiving so softly, and always being my safe home.',
  },
];

export const FinalSurprise: React.FC<FinalSurpriseProps> = ({
  onSendHearts,
  onReplayWelcome,
}) => {
  return (
    <section
      id="thank-you"
      className="relative z-10 scroll-mt-20 overflow-hidden bg-gradient-to-b from-[#FAF2E6] via-[#F7EAE1] to-[#F3DDE0] px-5 py-24 text-center text-[#3B0F1D] sm:px-8 lg:py-32"
      aria-label="Final Thank You Page for Ammi and Abu"
    >
      {/* Subtle golden & blush radiance behind heirloom thank you card */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-45"
        style={{
          background:
            'radial-gradient(circle, rgba(229, 183, 92, 0.32) 0%, rgba(235, 186, 194, 0.25) 45%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Ornate Royal Keepsake Thank You Card */}
        <div
          className="relative overflow-hidden rounded-3xl border border-[#C9963D]/45 bg-[#FFFBF5]/92 px-6 py-14 sm:px-14 sm:py-20"
          style={{
            boxShadow:
              '0 26px 68px rgba(59, 15, 29, 0.14), inset 0 0 0 1px rgba(255, 255, 255, 0.9)',
          }}
        >
          <div
            className="pointer-events-none absolute inset-3.5 rounded-2xl border border-[#C98290]/25 sm:inset-5"
            aria-hidden="true"
          />

          {/* Crown & Soft Pink Heart Crest */}
          <div className="relative z-10 mb-6 flex items-center justify-center gap-4 text-[#B6832B]">
            <svg viewBox="0 0 24 24" className="h-4 w-4 opacity-80" fill="currentColor" aria-hidden="true">
              <path d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z" />
            </svg>
            <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#C9963D]/70" />
            <div className="flex flex-col items-center">
              <svg viewBox="0 0 64 40" fill="none" className="h-8 w-12" aria-hidden="true">
                <path
                  d="M8 31L4 12L19 20L32 5L45 20L60 12L56 31H8Z"
                  stroke="#B6832B"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  fill="rgba(229, 183, 92, 0.18)"
                />
                <path d="M11 35H53" stroke="#B6832B" strokeWidth="2" strokeLinecap="round" />
                <circle cx="32" cy="4" r="2.4" fill="#B6832B" />
              </svg>
              <Heart
                className="animate-soft-heartbeat -mt-0.5 h-5 w-5 fill-[#C98290] text-[#C98290]"
                aria-hidden="true"
              />
            </div>
            <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#C9963D]/70" />
            <svg viewBox="0 0 24 24" className="h-4 w-4 opacity-80" fill="currentColor" aria-hidden="true">
              <path d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z" />
            </svg>
          </div>

          <p className="relative z-10 text-xs font-medium tracking-[0.24em] text-[#8F5F1A] uppercase">
            Forever Thankful
          </p>

          <h2 className="font-serif-luxury relative z-10 mt-3 text-balance text-4xl font-semibold tracking-tight text-[#3B0F1D] sm:text-6xl">
            Thank You, Ammi &amp; Abu
          </h2>

          <p className="font-serif-luxury relative z-10 mt-4 text-balance text-2xl font-semibold italic text-[#631E33] sm:text-3xl">
            I LOVE YOU AMMI &amp; ABU ❤️
          </p>

          <p className="relative z-10 mx-auto mt-5 max-w-2xl text-balance text-base leading-relaxed text-[#542635] sm:text-lg">
            May Allah bless you both with happiness, good health, peace and a long life. Ameen.
          </p>

          {/* Three Quiet Gratitude Pillars */}
          <div className="relative z-10 mt-10 grid grid-cols-1 gap-6 border-y border-[#C9963D]/25 py-8 text-center sm:grid-cols-3">
            {GRATITUDE_PILLARS.map((pillar) => (
              <div key={pillar.title} className="px-2">
                <h3 className="font-serif-luxury text-xl font-semibold text-[#4E1627]">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6E3E4C] sm:text-sm">
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>

          <p className="relative z-10 mt-8 text-xs font-semibold tracking-[0.22em] text-[#8F5F1A] uppercase">
            Always and forever yours, Fasiha ❤️
          </p>

          {/* Working Interactive Actions */}
          <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onSendHearts}
              className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-b from-[#4E1627] to-[#360E1B] px-6 py-2.5 text-sm font-semibold text-[#FAF2E6] transition-all hover:-translate-y-0.5 hover:brightness-110"
              style={{ boxShadow: '0 8px 22px rgba(59, 15, 29, 0.28)' }}
            >
              <Heart className="h-4 w-4 fill-[#EBBAC2] text-[#EBBAC2]" />
              <span>Send a Shower of Hearts</span>
            </button>

            <button
              type="button"
              onClick={onReplayWelcome}
              className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-xl border border-[#C9963D]/45 bg-[#FAF2E6] px-5 py-2.5 text-sm font-medium text-[#4E1627] transition-colors hover:bg-[#F3DFCC]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Replay Welcome</span>
            </button>

            <a
              href="#top"
              className="inline-flex min-h-[46px] items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-medium text-[#7A4454] transition-colors hover:text-[#3B0F1D]"
            >
              <ArrowUp className="h-4 w-4" />
              <span>Back to Top</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
