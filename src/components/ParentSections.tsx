import React, { useRef } from 'react';
import { Heart, Trash2, Upload } from 'lucide-react';
import {
  FATHER_CHILD_ILLUSTRATION,
  FLORAL_ISLAMIC_MAROON_BG,
  MOTHER_CHILD_ILLUSTRATION,
  PARENT_MESSAGES,
  PARENT_QUOTE_CARDS,
} from '../data/defaults';
import { ParentQuoteCard, PersonalPhotoKey, PersonalPhotosState } from '../types/keepsake';

interface ParentSectionsProps {
  photos: PersonalPhotosState;
  onUploadPhoto: (key: PersonalPhotoKey, file: File) => void;
  onRemovePhoto: (key: PersonalPhotoKey) => void;
  onTriggerHearts: () => void;
}

const CrownIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg
    viewBox="0 0 48 30"
    fill="none"
    className="h-6 w-10"
    style={{ color, filter: 'drop-shadow(0 0 8px rgba(229, 183, 92, 0.42))' }}
    aria-hidden="true"
  >
    <path
      d="M5 23L2.5 9L14 15L24 3.5L34 15L45.5 9L43 23H5Z"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
      fill="currentColor"
      fillOpacity="0.14"
    />
    <path d="M7.5 26.5H40.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    <circle cx="24" cy="3" r="1.8" fill="currentColor" />
  </svg>
);

const DecorativeQuoteArch: React.FC<{
  card: ParentQuoteCard;
  variant: 'cream' | 'maroon';
}> = ({ card, variant }) => {
  const isCream = variant === 'cream';

  return (
    <article
      className={`relative flex flex-col items-center justify-center overflow-hidden rounded-t-[76px] rounded-b-xl border p-5 text-center sm:p-6 ${
        isCream
          ? 'border-[#C9963D]/45 bg-[#FFFBF5]/92 text-[#3B0F1D] shadow-[0_14px_30px_rgba(59,15,29,0.09)]'
          : 'border-[#E5B75C]/42 bg-[#2B0A14]/86 text-[#FAF2E6] shadow-[0_14px_34px_rgba(0,0,0,0.45)]'
      }`}
    >
      <div
        className={`pointer-events-none absolute inset-2 rounded-t-[68px] rounded-b-lg border ${
          isCream ? 'border-[#C98290]/25' : 'border-[#E5B75C]/22'
        }`}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col items-center pt-2">
        <Heart
          className={`mb-3 h-4 w-4 ${
            isCream ? 'fill-[#C98290] text-[#C98290]' : 'fill-[#F6D88C] text-[#F6D88C]'
          }`}
          aria-hidden="true"
        />
        <p
          className={`text-[10px] font-semibold tracking-[0.2em] uppercase ${
            isCream ? 'text-[#8F5F1A]' : 'text-[#EBBAC2]'
          }`}
        >
          {card.eyebrow}
        </p>
        <blockquote
          className={`font-serif-luxury mt-2.5 text-lg leading-snug font-medium italic sm:text-[1.2rem] ${
            isCream ? 'text-[#4E1627]' : 'text-[#FFF4DC]'
          }`}
        >
          {card.quote}
        </blockquote>
        <span
          className={`my-3 h-[1px] w-10 ${isCream ? 'bg-[#C9963D]/55' : 'bg-[#E5B75C]/55'}`}
          aria-hidden="true"
        />
        <p
          className={`text-[11px] font-medium ${
            isCream ? 'text-[#7A4454]' : 'text-[#DFC4C8]'
          }`}
        >
          {card.note}
        </p>
      </div>
    </article>
  );
};

export const ParentSections: React.FC<ParentSectionsProps> = ({
  photos,
  onUploadPhoto,
  onRemovePhoto,
  onTriggerHearts,
}) => {
  const motherInputRef = useRef<HTMLInputElement | null>(null);
  const withMotherInputRef = useRef<HTMLInputElement | null>(null);
  const fatherInputRef = useRef<HTMLInputElement | null>(null);
  const withFatherInputRef = useRef<HTMLInputElement | null>(null);

  const mamaMsg = PARENT_MESSAGES.find((m) => m.id === 'mama')!;
  const dadMsg = PARENT_MESSAGES.find((m) => m.id === 'dad')!;
  const mamaQuotes = PARENT_QUOTE_CARDS.filter((c) => c.parent === 'mama');
  const dadQuotes = PARENT_QUOTE_CARDS.filter((c) => c.parent === 'dad');

  const mamaMainSrc = photos.mother || MOTHER_CHILD_ILLUSTRATION;
  const dadMainSrc = photos.father || FATHER_CHILD_ILLUSTRATION;

  return (
    <div id="parents" className="relative z-10 scroll-mt-24">
      {/* SEPARATE SECTION 1: MOTHER (AMMI) */}
      <section
        id="mother"
        className="relative overflow-hidden bg-gradient-to-b from-[#FAF2E6] via-[#F7EAE0] to-[#F3DEE0] py-20 text-[#3B0F1D] sm:py-24 lg:py-28"
      >
        <input
          ref={motherInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              onUploadPhoto('mother', file);
              e.target.value = '';
            }
          }}
        />
        <input
          ref={withMotherInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              onUploadPhoto('withMother', file);
              e.target.value = '';
            }
          }}
        />

        <svg
          viewBox="0 0 120 120"
          className="pointer-events-none absolute top-4 left-4 h-20 w-20 text-[#C9963D]/25 sm:h-28 sm:w-28"
          fill="none"
          aria-hidden="true"
        >
          <path d="M8 112V24C8 15 15 8 24 8H112" stroke="currentColor" strokeWidth="1.5" />
          <path d="M18 96V30C18 23 23 18 30 18H96" stroke="currentColor" strokeWidth="1" />
          <circle cx="24" cy="24" r="3" fill="currentColor" />
        </svg>
        <svg
          viewBox="0 0 120 120"
          className="pointer-events-none absolute right-4 bottom-4 h-20 w-20 rotate-180 text-[#C9963D]/25 sm:h-28 sm:w-28"
          fill="none"
          aria-hidden="true"
        >
          <path d="M8 112V24C8 15 15 8 24 8H112" stroke="currentColor" strokeWidth="1.5" />
          <path d="M18 96V30C18 23 23 18 30 18H96" stroke="currentColor" strokeWidth="1" />
          <circle cx="24" cy="24" r="3" fill="currentColor" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Mother Photo / Illustration + Optional Photo with Mother + Arched Quote Cards */}
            <div className="flex flex-col gap-5 lg:col-span-6">
              {photos.withMother ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <figure
                    className="overflow-hidden rounded-2xl border-2 border-[#C9963D]/55 bg-[#FFFBF5] p-2"
                    style={{ boxShadow: '0 16px 36px rgba(59, 15, 29, 0.14)' }}
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden rounded-xl">
                      <img
                        src={mamaMainSrc}
                        alt={photos.mother ? "Mother's photo" : 'Mother and child illustration'}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <figcaption className="font-serif-luxury mt-2 text-center text-sm italic text-[#7A3F4F]">
                      {photos.mother ? 'Beloved Ammi' : 'Illustrated Tribute'}
                    </figcaption>
                  </figure>
                  <figure
                    className="overflow-hidden rounded-2xl border-2 border-[#C9963D]/55 bg-[#FFFBF5] p-2"
                    style={{ boxShadow: '0 16px 36px rgba(59, 15, 29, 0.14)' }}
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden rounded-xl">
                      <img
                        src={photos.withMother}
                        alt="Photo with Mother"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <figcaption className="font-serif-luxury mt-2 text-center text-sm italic text-[#7A3F4F]">
                      With Ammi ❤️
                    </figcaption>
                  </figure>
                </div>
              ) : (
                <figure
                  className="overflow-hidden rounded-2xl border-2 border-[#C9963D]/55 bg-[#FFFBF5] p-2.5 sm:p-3"
                  style={{
                    boxShadow:
                      '0 20px 46px rgba(59, 15, 29, 0.14), 0 0 24px rgba(229, 183, 92, 0.12)',
                  }}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-xl sm:aspect-[5/4]">
                    <img
                      src={mamaMainSrc}
                      alt={
                        photos.mother
                          ? "Uploaded photo of Mother"
                          : 'Original watercolor and gold illustration of a loving mother embracing her child'
                      }
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="font-serif-luxury mt-2.5 text-center text-sm italic text-[#7A3F4F]">
                    “A mother’s embrace is the closest thing to warmth from heaven.”
                  </figcaption>
                </figure>
              )}

              {/* Contextual Quick Photo Controls for Ammi */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => motherInputRef.current?.click()}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#C9963D]/45 bg-[#FFFBF5] px-3.5 py-1.5 text-xs font-medium text-[#4E1627] transition-colors hover:bg-[#F3DFCC]"
                >
                  <Upload className="h-3.5 w-3.5 text-[#A06B1C]" />
                  <span>{photos.mother ? "Replace Mother's Photo" : "Upload Mother's Photo"}</span>
                </button>
                {photos.mother && (
                  <button
                    type="button"
                    onClick={() => onRemovePhoto('mother')}
                    className="inline-flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-lg border border-[#C98290]/40 bg-[#FFFBF5] text-[#631E33] hover:bg-[#F7DBE0]"
                    aria-label="Remove Mother's photo"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => withMotherInputRef.current?.click()}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#C9963D]/45 bg-[#FFFBF5] px-3.5 py-1.5 text-xs font-medium text-[#4E1627] transition-colors hover:bg-[#F3DFCC]"
                >
                  <Upload className="h-3.5 w-3.5 text-[#A06B1C]" />
                  <span>{photos.withMother ? 'Replace Photo with Mother' : 'Upload Photo with Mother'}</span>
                </button>
                {photos.withMother && (
                  <button
                    type="button"
                    onClick={() => onRemovePhoto('withMother')}
                    className="inline-flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-lg border border-[#C98290]/40 bg-[#FFFBF5] text-[#631E33] hover:bg-[#F7DBE0]"
                    aria-label="Remove photo with Mother"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                {mamaQuotes.map((card) => (
                  <DecorativeQuoteArch key={card.id} card={card} variant="cream" />
                ))}
              </div>
            </div>

            {/* Right Column: Ammi Heartfelt Tribute */}
            <div className="flex flex-col items-start lg:col-span-6">
              <div className="flex items-center gap-3">
                <CrownIcon color="#B6832B" />
                <span className="text-xs font-medium tracking-[0.2em] text-[#8A4A5A] uppercase">
                  For My Beloved Mother
                </span>
              </div>

              <h2 className="font-serif-luxury mt-3 text-balance text-4xl font-semibold tracking-tight text-[#3B0F1D] sm:text-5xl">
                {mamaMsg.salutation}
              </h2>
              <p className="mt-2 text-xs font-medium tracking-[0.14em] text-[#8F5F1A] uppercase">
                {mamaMsg.qualities.join(' · ')}
              </p>

              <div className="my-6 h-[1px] w-24 bg-[#C9963D]/60" />

              <div className="space-y-4 text-[15px] leading-[1.85] text-[#4C2230] sm:text-base">
                {mamaMsg.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <p className="font-serif-luxury mt-6 text-xl font-medium italic text-[#631E33]">
                {mamaMsg.closing}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <span className="text-xs font-semibold tracking-[0.18em] text-[#8F5F1A] uppercase">
                  {mamaMsg.signature}
                </span>
                <button
                  type="button"
                  onClick={onTriggerHearts}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[#C98290]/45 bg-[#FFF9F1] px-4 py-2 text-xs font-semibold text-[#631E33] transition-colors hover:bg-[#F7DBE0]"
                >
                  <Heart className="h-3.5 w-3.5 fill-[#C98290] text-[#C98290]" />
                  <span>Love You, Ammi</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEPARATE SECTION 2: FATHER (ABU) */}
      <section
        id="father"
        className="relative overflow-hidden border-y border-[#E5B75C]/25 bg-[#2B0A14] py-20 text-[#FAF2E6] sm:py-24 lg:py-28"
      >
        <input
          ref={fatherInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              onUploadPhoto('father', file);
              e.target.value = '';
            }
          }}
        />
        <input
          ref={withFatherInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              onUploadPhoto('withFather', file);
              e.target.value = '';
            }
          }}
        />

        <img
          src={FLORAL_ISLAMIC_MAROON_BG}
          alt=""
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(43, 10, 20, 0.72) 0%, rgba(52, 13, 25, 0.56) 50%, rgba(36, 8, 17, 0.82) 100%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Abu Heartfelt Tribute */}
            <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-6">
              <div className="flex items-center gap-3">
                <CrownIcon color="#F6D88C" />
                <span className="text-xs font-medium tracking-[0.2em] text-[#EBBAC2] uppercase">
                  For My Beloved Father
                </span>
              </div>

              <h2 className="font-serif-luxury led-text-gold mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                {dadMsg.salutation}
              </h2>
              <p className="mt-2 text-xs font-medium tracking-[0.14em] text-[#E5B75C] uppercase">
                {dadMsg.qualities.join(' · ')}
              </p>

              <div className="my-6 h-[1px] w-24 bg-[#E5B75C]/55" />

              <div className="space-y-4 text-[15px] leading-[1.85] text-[#F4E4DC] sm:text-base">
                {dadMsg.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <p className="font-serif-luxury mt-6 text-xl font-medium italic text-[#F6D88C]">
                {dadMsg.closing}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <span className="text-xs font-semibold tracking-[0.18em] text-[#EBBAC2] uppercase">
                  {dadMsg.signature}
                </span>
                <button
                  type="button"
                  onClick={onTriggerHearts}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[#E5B75C]/50 bg-[#260811]/82 px-4 py-2 text-xs font-semibold text-[#F6D88C] transition-colors hover:bg-[#4E1627]"
                >
                  <Heart className="h-3.5 w-3.5 fill-[#E5B75C] text-[#E5B75C]" />
                  <span>Love You, Abu</span>
                </button>
              </div>
            </div>

            {/* Right Column: Father Photo / Illustration + Optional Photo with Father + Arched Quote Cards */}
            <div className="order-1 flex flex-col gap-5 lg:order-2 lg:col-span-6">
              {photos.withFather ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <figure
                    className="overflow-hidden rounded-2xl border-2 border-[#E5B75C]/55 bg-[#2A0913] p-2"
                    style={{ boxShadow: '0 16px 40px rgba(0, 0, 0, 0.5)' }}
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden rounded-xl">
                      <img
                        src={dadMainSrc}
                        alt={photos.father ? "Father's photo" : 'Father and child illustration'}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <figcaption className="font-serif-luxury mt-2 text-center text-sm italic text-[#F0D9C8]">
                      {photos.father ? 'Beloved Abu' : 'Illustrated Tribute'}
                    </figcaption>
                  </figure>
                  <figure
                    className="overflow-hidden rounded-2xl border-2 border-[#E5B75C]/55 bg-[#2A0913] p-2"
                    style={{ boxShadow: '0 16px 40px rgba(0, 0, 0, 0.5)' }}
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden rounded-xl">
                      <img
                        src={photos.withFather}
                        alt="Photo with Father"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <figcaption className="font-serif-luxury mt-2 text-center text-sm italic text-[#F0D9C8]">
                      With Abu ❤️
                    </figcaption>
                  </figure>
                </div>
              ) : (
                <figure
                  className="overflow-hidden rounded-2xl border-2 border-[#E5B75C]/55 bg-[#2A0913] p-2.5 sm:p-3"
                  style={{
                    boxShadow:
                      '0 20px 50px rgba(0, 0, 0, 0.55), 0 0 28px rgba(229, 183, 92, 0.16)',
                  }}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-xl sm:aspect-[5/4]">
                    <img
                      src={dadMainSrc}
                      alt={
                        photos.father
                          ? "Uploaded photo of Father"
                          : "Original watercolor and gold illustration of a father holding his daughter's hand beneath an Islamic arch"
                      }
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="font-serif-luxury mt-2.5 text-center text-sm italic text-[#F0D9C8]">
                    “A father’s hand steadies your steps for a lifetime.”
                  </figcaption>
                </figure>
              )}

              {/* Contextual Quick Photo Controls for Abu */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => fatherInputRef.current?.click()}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#E5B75C]/45 bg-[#260811]/85 px-3.5 py-1.5 text-xs font-medium text-[#FAF2E6] transition-colors hover:border-[#F6D88C] hover:bg-[#4E1627]"
                >
                  <Upload className="h-3.5 w-3.5 text-[#F6D88C]" />
                  <span>{photos.father ? "Replace Father's Photo" : "Upload Father's Photo"}</span>
                </button>
                {photos.father && (
                  <button
                    type="button"
                    onClick={() => onRemovePhoto('father')}
                    className="inline-flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-lg border border-[#EBBAC2]/35 bg-[#260811]/85 text-[#F3DFE1] hover:bg-[#4E1627]"
                    aria-label="Remove Father's photo"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => withFatherInputRef.current?.click()}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#E5B75C]/45 bg-[#260811]/85 px-3.5 py-1.5 text-xs font-medium text-[#FAF2E6] transition-colors hover:border-[#F6D88C] hover:bg-[#4E1627]"
                >
                  <Upload className="h-3.5 w-3.5 text-[#F6D88C]" />
                  <span>{photos.withFather ? 'Replace Photo with Father' : 'Upload Photo with Father'}</span>
                </button>
                {photos.withFather && (
                  <button
                    type="button"
                    onClick={() => onRemovePhoto('withFather')}
                    className="inline-flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-lg border border-[#EBBAC2]/35 bg-[#260811]/85 text-[#F3DFE1] hover:bg-[#4E1627]"
                    aria-label="Remove photo with Father"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                {dadQuotes.map((card) => (
                  <DecorativeQuoteArch key={card.id} card={card} variant="maroon" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
