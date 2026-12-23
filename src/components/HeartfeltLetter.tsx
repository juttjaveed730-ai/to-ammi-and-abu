import React from 'react';
import { Heart } from 'lucide-react';
import { FAMILY_ILLUSTRATION, JOINT_PARENTS_LETTER } from '../data/defaults';

interface HeartfeltLetterProps {
  familyPhoto?: string;
  onSendLove: () => void;
}

export const HeartfeltLetter: React.FC<HeartfeltLetterProps> = ({ familyPhoto, onSendLove }) => {
  return (
    <section
      id="letter"
      className="relative z-10 scroll-mt-24 px-5 py-20 sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-3xl">
        {/* Section Heading */}
        <div className="mb-10 text-center">
          <p className="text-xs font-medium tracking-[0.22em] text-[#EBBAC2] uppercase">
            From My Heart to Yours
          </p>
          <h2 className="font-serif-luxury led-text-gold mt-3 text-balance text-3xl font-semibold sm:text-5xl">
            {JOINT_PARENTS_LETTER.heading}
          </h2>
        </div>

        {/* Luxury Warm Cream Parchment Stationery */}
        <article className="cream-parchment relative overflow-hidden rounded-2xl px-7 py-12 sm:px-14 sm:py-16">
          {/* Double antique-gold filigree inner border */}
          <div
            className="pointer-events-none absolute inset-3 rounded-xl border border-[#C9963D]/35 sm:inset-5"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-5 rounded-lg border border-[#C98290]/20 sm:inset-7"
            aria-hidden="true"
          />

          {/* Subtle blush floral corner glow */}
          <div
            className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full opacity-40"
            style={{
              background:
                'radial-gradient(circle, rgba(235, 186, 194, 0.72) 0%, transparent 72%)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            {/* Family Illustration Heirloom Vignette */}
            <div className="mb-6 flex flex-col items-center">
              <div className="w-full max-w-[300px] overflow-hidden rounded-2xl border border-[#C9963D]/45 bg-[#FFFBF5] p-1.5 shadow-[0_10px_28px_rgba(78,17,34,0.12)] sm:max-w-[340px]">
                <img
                  src={familyPhoto || FAMILY_ILLUSTRATION}
                  alt={familyPhoto ? 'Uploaded family photo' : 'Original fine-art illustration of a loving Muslim family embracing'}
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full rounded-xl object-cover object-top"
                />
              </div>
              <p className="mt-4 text-[11px] font-medium tracking-[0.2em] text-[#8F5F1A] uppercase">
                A Letter for Both Parents
              </p>
            </div>

            <h3 className="font-serif-luxury text-center text-3xl font-semibold italic text-[#4E1627] sm:text-4xl">
              {JOINT_PARENTS_LETTER.salutation}
            </h3>

            <div className="mx-auto my-6 h-[1px] w-24 bg-gradient-to-r from-transparent via-[#C9963D]/70 to-transparent" />

            <div className="space-y-5 text-[15.5px] leading-[1.9] text-[#3F1A26] sm:text-[17px]">
              {JOINT_PARENTS_LETTER.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'first-letter:font-serif-luxury first-letter:float-left first-letter:mr-2.5 first-letter:text-5xl first-letter:leading-[0.85] first-letter:font-semibold first-letter:text-[#7A1E36]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 border-t border-[#C9963D]/30 pt-7 text-center">
              <p className="font-serif-luxury text-xl font-medium italic text-[#631E33] sm:text-2xl">
                {JOINT_PARENTS_LETTER.closing}
              </p>
              <p className="mt-3 text-xs font-semibold tracking-[0.2em] text-[#8F5F1A] uppercase">
                {JOINT_PARENTS_LETTER.signature}
              </p>

              <button
                type="button"
                onClick={onSendLove}
                className="mt-7 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[#4E1627] px-6 py-2.5 text-xs font-semibold tracking-wide text-[#FAF2E6] transition-all hover:bg-[#631E33]"
                style={{ boxShadow: '0 8px 20px rgba(78, 22, 39, 0.28)' }}
              >
                <Heart className="h-4 w-4 fill-[#EBBAC2] text-[#EBBAC2]" />
                <span>Send Love to Ammi &amp; Abu</span>
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
