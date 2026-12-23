import React, { useState } from 'react';
import { Check, Copy, Heart } from 'lucide-react';
import { ISLAMIC_DUAS } from '../data/defaults';

interface IslamicDuasSectionProps {
  ameenCount: number;
  onSayAmeen: () => void;
  onCopySuccess: (title: string) => void;
}

export const IslamicDuasSection: React.FC<IslamicDuasSectionProps> = ({
  ameenCount,
  onSayAmeen,
  onCopySuccess,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string, title: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      onCopySuccess(title);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      onCopySuccess(title);
    }
  };

  return (
    <section
      id="duas"
      className="relative z-10 scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#FAF2E6] via-[#F7ECDF] to-[#FAF2E6] py-20 text-[#36101B] sm:py-24 lg:py-28"
    >
      {/* Delicate Antique-Gold Islamic Corner Filigree */}
      <svg
        viewBox="0 0 140 140"
        className="pointer-events-none absolute top-4 left-4 h-24 w-24 text-[#C9963D]/30 sm:h-36 sm:w-36"
        fill="none"
        aria-hidden="true"
      >
        <path d="M10 130V30C10 19 19 10 30 10H130" stroke="currentColor" strokeWidth="1.5" />
        <path d="M22 110V36C22 28 28 22 36 22H110" stroke="currentColor" strokeWidth="1" />
        <path d="M10 50C28 50 50 28 50 10" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="28" cy="28" r="4" fill="currentColor" fillOpacity="0.45" />
      </svg>
      <svg
        viewBox="0 0 140 140"
        className="pointer-events-none absolute top-4 right-4 h-24 w-24 rotate-90 text-[#C9963D]/30 sm:h-36 sm:w-36"
        fill="none"
        aria-hidden="true"
      >
        <path d="M10 130V30C10 19 19 10 30 10H130" stroke="currentColor" strokeWidth="1.5" />
        <path d="M22 110V36C22 28 28 22 36 22H110" stroke="currentColor" strokeWidth="1" />
        <path d="M10 50C28 50 50 28 50 10" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="28" cy="28" r="4" fill="currentColor" fillOpacity="0.45" />
      </svg>
      <div className="relative z-10 mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="font-arabic text-2xl text-[#8F5F1A]" dir="rtl" lang="ar">
            الدُّعَاءُ لِلْوَالِدَيْنِ
          </p>
          <h2 className="font-serif-luxury mt-1 text-balance text-3xl font-semibold tracking-tight text-[#3B0F1D] sm:text-5xl">
            Islamic Duas for Parents
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#6B3B48] sm:text-base">
            Sacred prayers with Urdu translations — asking Allah to surround Ammi and Abu with mercy, peace, good health, and endless barakah.
          </p>
        </div>

        {/* Duas Grid */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
          {ISLAMIC_DUAS.map((dua) => {
            const copyPayload = `${dua.arabic}\n\n${dua.urdu}\n\n${dua.english} (${dua.reference})`;
            const isCopied = copiedId === dua.id;

            return (
              <article
                key={dua.id}
                className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#C9963D]/35 bg-[#FFFBF5] p-6 sm:p-8"
                style={{
                  boxShadow:
                    '0 14px 36px rgba(59, 15, 29, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
                }}
              >
                {/* Delicate corner accents */}
                <span
                  className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t border-l border-[#C9963D]/55"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t border-r border-[#C9963D]/55"
                  aria-hidden="true"
                />

                <div>
                  {/* Quiet unboxed metadata row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C9963D]/20 pb-3">
                    <div>
                      <h3 className="font-serif-luxury text-xl font-semibold text-[#4E1627] sm:text-2xl">
                        {dua.title}
                      </h3>
                      <p className="text-xs text-[#8F5F1A]">{dua.reference}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleCopy(dua.id, copyPayload, dua.title)}
                      className="inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[#C9963D]/35 bg-[#FAF2E6] px-3 py-1.5 text-xs font-medium text-[#5B1C2E] transition-colors hover:bg-[#F3E2CE]"
                      aria-label={`Copy ${dua.title}`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#8F5F1A]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Arabic Dua */}
                  <p
                    className="font-arabic mt-6 text-right text-2xl font-bold text-[#3B0F1D] sm:text-[1.75rem]"
                    dir="rtl"
                    lang="ar"
                  >
                    {dua.arabic}
                  </p>

                  {/* Transliteration */}
                  <p className="mt-3 text-xs italic leading-relaxed text-[#7E4D5B] sm:text-sm">
                    {dua.transliteration}
                  </p>

                  {/* Urdu Translation */}
                  <div className="mt-5 rounded-xl border border-[#C98290]/25 bg-[#F8EAEB]/55 px-4 py-3.5">
                    <p className="mb-1 text-right text-[11px] font-medium tracking-wider text-[#8A4A5A]">
                      اردو ترجمہ
                    </p>
                    <p
                      className="font-urdu text-right text-lg text-[#4A1424] sm:text-xl"
                      dir="rtl"
                      lang="ur"
                    >
                      {dua.urdu}
                    </p>
                  </div>

                  {/* English Translation */}
                  <p className="mt-4 text-sm leading-relaxed text-[#522735]">
                    {dua.english}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Say Ameen Button */}
        <div className="mt-12 flex flex-col items-center text-center">
          <button
            type="button"
            onClick={onSayAmeen}
            className="inline-flex min-h-[50px] cursor-pointer items-center gap-2.5 rounded-xl border border-[#D4A44B]/70 bg-gradient-to-b from-[#4E1627] to-[#360E1B] px-8 py-3 text-sm font-semibold text-[#FAF2E6] transition-all hover:-translate-y-0.5 hover:brightness-110 sm:text-base"
            style={{ boxShadow: '0 10px 26px rgba(59, 15, 29, 0.28)' }}
          >
            <Heart className="h-4 w-4 fill-[#EBBAC2] text-[#EBBAC2]" />
            <span>Say Ameen for Ammi &amp; Abu</span>
          </button>
          <p className="mt-3 text-xs text-[#7E4D5B] tabular-nums">
            {ameenCount > 0
              ? `Ameen said ${ameenCount} ${ameenCount === 1 ? 'time' : 'times'} · May Allah accept every prayer.`
              : 'Tap to send a prayer & soft hearts for Ammi and Abu.'}
          </p>
        </div>
      </div>
    </section>
  );
};
