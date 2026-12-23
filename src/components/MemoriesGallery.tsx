import React, { useEffect, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Copy, Heart, X } from 'lucide-react';
import { MemoryCategory, MemoryPhoto, QuoteCardItem } from '../types/keepsake';

interface MemoriesGalleryProps {
  memories: MemoryPhoto[];
  quoteCards: QuoteCardItem[];
  onCopyQuote: (title: string) => void;
}

const FILTER_TABS: { id: MemoryCategory; label: string }[] = [
  { id: 'all', label: 'All Moments' },
  { id: 'ammi', label: 'Ammi' },
  { id: 'abu', label: 'Abu' },
  { id: 'family', label: 'Family' },
];

const CardMotif: React.FC<{ motif: QuoteCardItem['motif']; color: string }> = ({
  motif,
  color,
}) => {
  if (motif === 'heart') {
    return <Heart className="h-5 w-5" style={{ color, fill: color }} aria-hidden="true" />;
  }
  if (motif === 'crown') {
    return (
      <svg viewBox="0 0 48 30" fill="none" className="h-5 w-8" style={{ color }} aria-hidden="true">
        <path
          d="M5 23L2.5 9L14 15L24 3.5L34 15L45.5 9L43 23H5Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
          fill="currentColor"
          fillOpacity="0.18"
        />
        <path d="M7.5 26.5H40.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill={color} aria-hidden="true">
      <path d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z" />
    </svg>
  );
};

export const MemoriesGallery: React.FC<MemoriesGalleryProps> = ({
  memories,
  quoteCards,
  onCopyQuote,
}) => {
  const [filter, setFilter] = useState<MemoryCategory>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered =
    filter === 'all' ? memories : memories.filter((item) => item.category === filter);

  const filteredQuotes =
    filter === 'all' ? quoteCards : quoteCards.filter((card) => card.category === filter);

  const activePhoto = activeIndex !== null ? filtered[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, filtered.length]);

  const handleCopy = async (card: QuoteCardItem) => {
    try {
      await navigator.clipboard.writeText(`${card.quote} — ${card.attribution}`);
    } catch {
      // Fallback notification still shows cleanly
    }
    setCopiedId(card.id);
    onCopyQuote(card.title);
    window.setTimeout(() => setCopiedId((prev) => (prev === card.id ? null : prev)), 2000);
  };

  return (
    <section
      id="memories"
      className="relative z-10 mx-auto max-w-[1240px] scroll-mt-24 px-5 py-20 sm:px-8 lg:py-28"
    >
      {/* Section Header */}
      <div className="mb-12 flex flex-col items-start justify-between gap-6 border-b border-[#E5B75C]/20 pb-8 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.22em] text-[#EBBAC2] uppercase">
            Keepsake Collection
          </p>
          <h2 className="font-serif-luxury led-text-gold mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
            Our Beautiful Memories
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#E7D4D0] sm:text-base">
            Illustrated keepsakes and heartfelt reflections celebrating the warmth, wisdom, and blessings of Ammi and Abu.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#E5B75C]/22 bg-[#2E0B16] p-1"
          role="tablist"
          aria-label="Filter keepsakes by person"
        >
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => {
                setFilter(tab.id);
                setActiveIndex(null);
              }}
              className={`min-h-[38px] cursor-pointer rounded-md px-4 py-1.5 text-xs font-medium whitespace-nowrap transition-colors sm:text-sm ${
                filter === tab.id
                  ? 'bg-[#E5B75C] text-[#240811] shadow-sm'
                  : 'text-[#DFC4C8] hover:text-[#FFF8EE]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Illustrated Keepsake Cards Grid */}
      <div className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((item, idx) => (
          <article
            key={item.id}
            className="group relative flex flex-col overflow-hidden rounded-xl border border-[#E5B75C]/28 bg-[#2E0B16] transition-all duration-300 hover:border-[#F6D88C]/60"
            style={{ boxShadow: '0 14px 32px rgba(10, 2, 5, 0.45)' }}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="relative block aspect-[4/5] w-full cursor-pointer overflow-hidden text-left"
              aria-label={`View keepsake artwork: ${item.title}`}
            >
              <img
                src={item.src}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                style={{ objectPosition: item.objectPosition || '50% 45%' }}
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#240811]/90 via-[#240811]/12 to-transparent"
                aria-hidden="true"
              />
            </button>

            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#EBBAC2]">
                  <span className="capitalize">
                    {item.category === 'ammi' ? 'Ammi' : item.category === 'abu' ? 'Abu' : 'Family'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{item.dateLabel}</span>
                </div>
                <h3 className="font-serif-luxury mt-1.5 text-xl font-semibold text-[#FAF2E6]">
                  {item.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#E3C8CC]">
                  {item.caption}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Decorative Quote Cards Grid (Replacing Empty Photo Placeholders) */}
      <div className="border-t border-[#E5B75C]/18 pt-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif-luxury text-2xl font-semibold text-[#FAF2E6] sm:text-3xl">
            Words Kept in Gold for Ammi &amp; Abu
          </h3>
          <span className="text-xs text-[#DFC4C8] tabular-nums">
            {filteredQuotes.length} {filteredQuotes.length === 1 ? 'quote' : 'quotes'}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredQuotes.map((card, index) => {
            const isCream = index % 2 === 0;
            const isCopied = copiedId === card.id;

            return (
              <article
                key={card.id}
                className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 sm:p-7 ${
                  isCream
                    ? 'cream-parchment border-[#C9963D]/45 text-[#3B0F1D]'
                    : 'border-[#E5B75C]/38 bg-gradient-to-b from-[#3B0F1D] to-[#280913] text-[#FAF2E6] shadow-[0_14px_34px_rgba(10,2,5,0.48)]'
                }`}
              >
                {/* Delicate double inner corner filigree */}
                <span
                  className={`pointer-events-none absolute top-3 left-3 h-4 w-4 border-t border-l ${
                    isCream ? 'border-[#C9963D]/55' : 'border-[#F6D88C]/45'
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={`pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r border-b ${
                    isCream ? 'border-[#C9963D]/55' : 'border-[#F6D88C]/45'
                  }`}
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <CardMotif
                      motif={card.motif}
                      color={isCream ? '#B6832B' : '#F6D88C'}
                    />
                    <button
                      type="button"
                      onClick={() => void handleCopy(card)}
                      className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1 text-[11px] font-medium transition-colors ${
                        isCream
                          ? 'border-[#C9963D]/40 bg-[#FFF9F1] text-[#5B1C2E] hover:bg-[#F3E1CC]'
                          : 'border-[#E5B75C]/35 bg-[#240811]/70 text-[#F6D88C] hover:bg-[#4E1627]'
                      }`}
                      aria-label={`Copy quote: ${card.title}`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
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

                  <p
                    className={`mt-4 text-[11px] font-semibold tracking-[0.18em] uppercase ${
                      isCream ? 'text-[#8F5F1A]' : 'text-[#EBBAC2]'
                    }`}
                  >
                    {card.title}
                  </p>

                  <blockquote
                    className={`font-serif-luxury mt-3 text-xl leading-snug font-medium italic sm:text-[1.4rem] ${
                      isCream ? 'text-[#4E1627]' : 'text-[#FFF4DC]'
                    }`}
                  >
                    {card.quote}
                  </blockquote>
                </div>

                <div
                  className={`mt-6 border-t pt-3.5 text-xs font-medium ${
                    isCream
                      ? 'border-[#C9963D]/25 text-[#7A4454]'
                      : 'border-[#E5B75C]/22 text-[#DFC4C8]'
                  }`}
                >
                  {card.attribution}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Viewer for Illustrated Keepsake Cards */}
      {activePhoto && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#18050B]/95 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            className="absolute top-4 right-4 z-50 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E5B75C]/35 bg-[#310C18] text-[#FAF2E6] hover:border-[#F6D88C]"
            aria-label="Close keepsake view"
          >
            <X className="h-5 w-5" />
          </button>

          {filtered.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length);
                }}
                className="absolute left-3 z-50 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E5B75C]/35 bg-[#310C18]/85 text-[#FAF2E6] hover:border-[#F6D88C] sm:left-6"
                aria-label="Previous keepsake"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((activeIndex + 1) % filtered.length);
                }}
                className="absolute right-3 z-50 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E5B75C]/35 bg-[#310C18]/85 text-[#FAF2E6] hover:border-[#F6D88C] sm:right-6"
                aria-label="Next keepsake"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div
            className="flex max-h-[90vh] w-full max-w-4xl flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="relative max-h-[68vh] overflow-hidden rounded-xl border border-[#F6D88C]/40 bg-[#FAF2E6]"
              style={{ boxShadow: '0 0 42px rgba(229, 183, 92, 0.2), 0 24px 60px rgba(0,0,0,0.8)' }}
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="max-w-xl text-center">
              <p className="text-xs text-[#EBBAC2]">
                <span className="capitalize">
                  {activePhoto.category === 'ammi'
                    ? 'Ammi'
                    : activePhoto.category === 'abu'
                      ? 'Abu'
                      : 'Family'}
                </span>
                {' · '}
                <span>{activePhoto.dateLabel}</span>
              </p>
              <h3 className="font-serif-luxury mt-1 text-2xl font-semibold text-[#FAF2E6] sm:text-3xl">
                {activePhoto.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#E3C8CC]">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
