import React, { useRef } from 'react';
import { RefreshCw, RotateCcw, Trash2, Upload } from 'lucide-react';
import {
  FAMILY_ILLUSTRATION,
  FATHER_CHILD_ILLUSTRATION,
  MOTHER_CHILD_ILLUSTRATION,
} from '../data/defaults';
import { PersonalPhotoKey, PersonalPhotosState } from '../types/keepsake';

interface PersonalizePhotosPanelProps {
  photos: PersonalPhotosState;
  onUploadPhoto: (key: PersonalPhotoKey, file: File) => void;
  onRemovePhoto: (key: PersonalPhotoKey) => void;
  onResetAll: () => void;
}

interface SlotMeta {
  key: PersonalPhotoKey;
  buttonLabel: string;
  title: string;
  whereShown: string;
  fallbackSrc: string;
  fallbackAlt: string;
}

const SLOT_DEFINITIONS: SlotMeta[] = [
  {
    key: 'mother',
    buttonLabel: "Upload Mother's Photo",
    title: "Mother's Photo",
    whereShown: 'MAMA frame · Ammi section · Memories',
    fallbackSrc: MOTHER_CHILD_ILLUSTRATION,
    fallbackAlt: 'Default mother and child illustration',
  },
  {
    key: 'father',
    buttonLabel: "Upload Father's Photo",
    title: "Father's Photo",
    whereShown: 'DAD frame · Abu section · Memories',
    fallbackSrc: FATHER_CHILD_ILLUSTRATION,
    fallbackAlt: 'Default father and child illustration',
  },
  {
    key: 'family',
    buttonLabel: 'Upload Family Photo',
    title: 'Family Photo',
    whereShown: 'Welcome · Letter · Memories',
    fallbackSrc: FAMILY_ILLUSTRATION,
    fallbackAlt: 'Default loving family illustration',
  },
  {
    key: 'withMother',
    buttonLabel: 'Upload Photo with Mother',
    title: 'Photo with Mother',
    whereShown: 'MAMA frame · Ammi section',
    fallbackSrc: MOTHER_CHILD_ILLUSTRATION,
    fallbackAlt: 'Default mother and child illustration',
  },
  {
    key: 'withFather',
    buttonLabel: 'Upload Photo with Father',
    title: 'Photo with Father',
    whereShown: 'DAD frame · Abu section',
    fallbackSrc: FATHER_CHILD_ILLUSTRATION,
    fallbackAlt: 'Default father and child illustration',
  },
];

export const PersonalizePhotosPanel: React.FC<PersonalizePhotosPanelProps> = ({
  photos,
  onUploadPhoto,
  onRemovePhoto,
  onResetAll,
}) => {
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const uploadedCount = Object.values(photos).filter(Boolean).length;

  return (
    <section
      id="personalize"
      className="relative z-10 mx-auto max-w-[1340px] scroll-mt-24 px-5 pb-16 sm:px-8 lg:pb-24"
      aria-label="Personalize this gift with your own photos"
    >
      <div
        className="relative overflow-hidden rounded-2xl border border-[#E5B75C]/30 bg-gradient-to-b from-[#330D19]/92 via-[#2A0A14]/94 to-[#220710]/95 p-6 sm:p-8 lg:p-10"
        style={{
          boxShadow:
            '0 20px 56px rgba(10, 2, 5, 0.55), inset 0 1px 0 rgba(246, 216, 140, 0.16)',
        }}
      >
        {/* Header */}
        <div className="mb-8 flex flex-col items-start justify-between gap-4 border-b border-[#E5B75C]/20 pb-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] text-[#EBBAC2] uppercase">
              Customize This Gift
            </p>
            <h2 className="font-serif-luxury led-text-gold mt-2 text-balance text-3xl font-semibold sm:text-4xl">
              Personalize With Your Own Family Photos
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#E7D4D0]">
              Choose pictures from your mobile gallery or computer. Every preview updates immediately across the website, and any slot left unchanged keeps its beautiful illustration.
            </p>
          </div>

          {uploadedCount > 0 && (
            <button
              type="button"
              onClick={onResetAll}
              className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-[#EBBAC2]/40 bg-[#240811]/80 px-4 py-2 text-xs font-medium whitespace-nowrap text-[#F3DFE1] transition-colors hover:border-[#F6D88C] hover:text-[#FFF8EE]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Restore Illustrations</span>
            </button>
          )}
        </div>

        {/* 5 Separate Photo Upload Cards with Immediate Live Preview */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {SLOT_DEFINITIONS.map((slot) => {
            const customSrc = photos[slot.key];
            const previewSrc = customSrc || slot.fallbackSrc;
            const isUploaded = Boolean(customSrc);

            return (
              <article
                key={slot.key}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#E5B75C]/28 bg-[#FAF2E6] p-3 text-[#3B0F1D] transition-all hover:border-[#F6D88C]/80"
                style={{ boxShadow: '0 10px 26px rgba(10, 2, 5, 0.28)' }}
              >
                <input
                  ref={(el) => {
                    inputRefs.current[slot.key] = el;
                  }}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      onUploadPhoto(slot.key, file);
                      e.target.value = '';
                    }
                  }}
                />

                <div>
                  {/* Immediate Image Preview */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#C9963D]/35 bg-[#F3E4D2]">
                    <img
                      src={previewSrc}
                      alt={isUploaded ? `Preview of ${slot.title}` : slot.fallbackAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>

                  <div className="mt-3 px-0.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-serif-luxury text-lg font-semibold leading-tight text-[#3B0F1D]">
                        {slot.title}
                      </h3>
                      <span className="shrink-0 text-[10px] font-medium text-[#8F5F1A]">
                        {isUploaded ? 'Your Photo' : 'Illustration'}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-[#743E4D]">
                      {slot.whereShown}
                    </p>
                  </div>
                </div>

                {/* Upload / Replace / Remove Controls */}
                <div className="mt-4 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => inputRefs.current[slot.key]?.click()}
                    className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#4E1627] px-2.5 py-2 text-center text-[11px] leading-tight font-semibold text-[#FAF2E6] transition-colors hover:bg-[#631E33]"
                  >
                    {isUploaded ? (
                      <>
                        <RefreshCw className="h-3.5 w-3.5 shrink-0 text-[#F6D88C]" />
                        <span>Replace Photo</span>
                      </>
                    ) : (
                      <>
                        <Upload className="h-3.5 w-3.5 shrink-0 text-[#F6D88C]" />
                        <span>{slot.buttonLabel}</span>
                      </>
                    )}
                  </button>

                  {isUploaded && (
                    <button
                      type="button"
                      onClick={() => onRemovePhoto(slot.key)}
                      className="inline-flex min-h-[36px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#C98290]/45 bg-[#FFF9F1] px-3 py-1.5 text-xs font-medium text-[#631E33] transition-colors hover:bg-[#F7DBE0]"
                    >
                      <Trash2 className="h-3.5 w-3.5 shrink-0" />
                      <span>Remove</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs text-[#DFC4C8] tabular-nums">
          {uploadedCount === 0
            ? 'Showing default illustrations everywhere · Upload any photo above to personalize instantly.'
            : `${uploadedCount} of 5 personal ${uploadedCount === 1 ? 'photo' : 'photos'} saved on this device · Remove anytime to restore illustrations.`}
        </p>
      </div>
    </section>
  );
};
