import React from 'react';
import { Heart, Maximize2 } from 'lucide-react';
import { FrameId, LetterPhotoConfig, LightingMode } from '../types/keepsake';

interface AcrylicFrameProps {
  frameId: FrameId;
  titleLabel: string;
  letters: LetterPhotoConfig[];
  headlineText: string;
  signatureText: string;
  lightingMode: LightingMode;
  onInspect?: (frameId: FrameId) => void;
  onSendLove?: () => void;
  compactControls?: boolean;
  isLightbox?: boolean;
}

const LIGHTING_STYLES: Record<
  LightingMode,
  {
    edgeColor: string;
    innerGlow: string;
    outerShadow: string;
    strokeColor: string;
    accentFill: string;
    slotGradient: string;
    tablePool: string;
    textClass: string;
    crownGlow: string;
    plateBg: string;
    wallHalo: string;
  }
> = {
  gold: {
    edgeColor: 'rgba(255, 217, 130, 0.9)',
    innerGlow:
      'inset 0 0 26px rgba(245, 190, 82, 0.34), inset 0 -40px 58px rgba(245, 186, 70, 0.28), inset 0 0 3px rgba(255, 244, 210, 0.95)',
    outerShadow:
      '0 0 22px rgba(245, 192, 82, 0.42), 0 0 64px rgba(229, 155, 36, 0.24), 0 18px 40px rgba(0, 0, 0, 0.65)',
    strokeColor: '#FFE5A3',
    accentFill: '#FCD986',
    slotGradient:
      'linear-gradient(90deg, rgba(229,155,36,0.08) 0%, rgba(255,222,135,0.95) 18%, rgba(255,247,222,1) 50%, rgba(255,222,135,0.95) 82%, rgba(229,155,36,0.08) 100%)',
    tablePool:
      'radial-gradient(ellipse 68% 92% at 50% 8%, rgba(245, 189, 76, 0.44) 0%, rgba(214, 140, 32, 0.19) 46%, rgba(36, 8, 17, 0) 78%)',
    textClass: 'led-text-gold',
    crownGlow: 'drop-shadow(0 0 8px rgba(255, 215, 118, 0.85)) drop-shadow(0 0 18px rgba(229, 155, 36, 0.55))',
    plateBg:
      'linear-gradient(170deg, rgba(255, 238, 196, 0.09) 0%, rgba(38, 10, 18, 0.52) 48%, rgba(245, 190, 82, 0.14) 100%)',
    wallHalo:
      'radial-gradient(ellipse 62% 58% at 50% 56%, rgba(245, 186, 70, 0.24) 0%, rgba(184, 123, 30, 0.09) 48%, rgba(0, 0, 0, 0) 76%)',
  },
  white: {
    edgeColor: 'rgba(255, 248, 232, 0.94)',
    innerGlow:
      'inset 0 0 26px rgba(255, 244, 218, 0.34), inset 0 -42px 58px rgba(255, 236, 198, 0.28), inset 0 0 3px rgba(255, 255, 255, 0.96)',
    outerShadow:
      '0 0 24px rgba(255, 243, 214, 0.42), 0 0 64px rgba(255, 228, 178, 0.22), 0 18px 40px rgba(0, 0, 0, 0.65)',
    strokeColor: '#FFF8E7',
    accentFill: '#FFF3D4',
    slotGradient:
      'linear-gradient(90deg, rgba(255,244,218,0.1) 0%, rgba(255,248,232,0.96) 18%, rgba(255,255,255,1) 50%, rgba(255,248,232,0.96) 82%, rgba(255,244,218,0.1) 100%)',
    tablePool:
      'radial-gradient(ellipse 68% 92% at 50% 8%, rgba(255, 242, 212, 0.38) 0%, rgba(242, 212, 160, 0.16) 48%, rgba(36, 8, 17, 0) 78%)',
    textClass: 'led-text-white',
    crownGlow: 'drop-shadow(0 0 8px rgba(255, 250, 235, 0.9)) drop-shadow(0 0 18px rgba(255, 234, 190, 0.5))',
    plateBg:
      'linear-gradient(170deg, rgba(255, 250, 238, 0.1) 0%, rgba(38, 10, 18, 0.48) 48%, rgba(255, 240, 206, 0.14) 100%)',
    wallHalo:
      'radial-gradient(ellipse 62% 58% at 50% 56%, rgba(255, 242, 212, 0.22) 0%, rgba(255, 224, 168, 0.08) 48%, rgba(0, 0, 0, 0) 76%)',
  },
  rose: {
    edgeColor: 'rgba(244, 198, 208, 0.92)',
    innerGlow:
      'inset 0 0 28px rgba(235, 176, 188, 0.36), inset 0 -42px 60px rgba(229, 152, 170, 0.3), inset 0 0 3px rgba(255, 240, 243, 0.95)',
    outerShadow:
      '0 0 24px rgba(235, 176, 188, 0.44), 0 0 64px rgba(201, 130, 144, 0.26), 0 18px 40px rgba(15, 3, 7, 0.65)',
    strokeColor: '#FDE0E5',
    accentFill: '#F5C4CD',
    slotGradient:
      'linear-gradient(90deg, rgba(229,152,170,0.08) 0%, rgba(247,208,216,0.96) 18%, rgba(255,244,246,1) 50%, rgba(247,208,216,0.96) 82%, rgba(229,152,170,0.08) 100%)',
    tablePool:
      'radial-gradient(ellipse 68% 92% at 50% 8%, rgba(235, 186, 194, 0.44) 0%, rgba(201, 130, 144, 0.2) 48%, rgba(36, 8, 17, 0) 78%)',
    textClass: 'led-text-rose',
    crownGlow: 'drop-shadow(0 0 8px rgba(247, 208, 216, 0.9)) drop-shadow(0 0 18px rgba(201, 130, 144, 0.55))',
    plateBg:
      'linear-gradient(170deg, rgba(247, 219, 224, 0.1) 0%, rgba(44, 11, 22, 0.5) 48%, rgba(235, 186, 194, 0.16) 100%)',
    wallHalo:
      'radial-gradient(ellipse 62% 58% at 50% 56%, rgba(235, 186, 194, 0.26) 0%, rgba(201, 130, 144, 0.1) 48%, rgba(0, 0, 0, 0) 76%)',
  },
  candle: {
    edgeColor: 'rgba(235, 168, 62, 0.78)',
    innerGlow:
      'inset 0 0 24px rgba(214, 130, 28, 0.28), inset 0 -44px 56px rgba(214, 130, 28, 0.24), inset 0 0 2px rgba(255, 214, 138, 0.78)',
    outerShadow:
      '0 0 20px rgba(224, 140, 32, 0.32), 0 0 58px rgba(184, 98, 18, 0.2), 0 18px 40px rgba(0, 0, 0, 0.72)',
    strokeColor: '#F2BC60',
    accentFill: '#EBB04C',
    slotGradient:
      'linear-gradient(90deg, rgba(196,112,20,0.06) 0%, rgba(235,168,62,0.85) 20%, rgba(255,212,130,0.95) 50%, rgba(235,168,62,0.85) 80%, rgba(196,112,20,0.06) 100%)',
    tablePool:
      'radial-gradient(ellipse 64% 88% at 50% 8%, rgba(224, 142, 32, 0.36) 0%, rgba(168, 86, 16, 0.14) 48%, rgba(36, 8, 17, 0) 78%)',
    textClass: 'led-text-candle',
    crownGlow: 'drop-shadow(0 0 8px rgba(235, 160, 48, 0.8)) drop-shadow(0 0 16px rgba(184, 98, 18, 0.5))',
    plateBg:
      'linear-gradient(170deg, rgba(235, 178, 82, 0.06) 0%, rgba(36, 9, 17, 0.62) 48%, rgba(214, 130, 28, 0.12) 100%)',
    wallHalo:
      'radial-gradient(ellipse 60% 56% at 50% 56%, rgba(214, 130, 28, 0.2) 0%, rgba(140, 72, 14, 0.08) 48%, rgba(0, 0, 0, 0) 76%)',
  },
  off: {
    edgeColor: 'rgba(218, 198, 172, 0.26)',
    innerGlow: 'inset 0 0 12px rgba(255, 255, 255, 0.06), inset 0 0 1px rgba(255, 255, 255, 0.28)',
    outerShadow: '0 22px 44px rgba(0, 0, 0, 0.72)',
    strokeColor: 'rgba(240, 224, 200, 0.34)',
    accentFill: 'rgba(240, 224, 200, 0.38)',
    slotGradient:
      'linear-gradient(90deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.12) 50%, rgba(255,255,255,0.02) 100%)',
    tablePool: 'radial-gradient(ellipse 60% 70% at 50% 8%, rgba(0, 0, 0, 0.38) 0%, rgba(0, 0, 0, 0) 76%)',
    textClass: 'led-text-off',
    crownGlow: 'none',
    plateBg: 'linear-gradient(170deg, rgba(255, 248, 236, 0.04) 0%, rgba(30, 7, 14, 0.44) 100%)',
    wallHalo: 'none',
  },
};

function positionToPreserveAspect(pos?: string): string {
  if (!pos) return 'xMidYMid slice';
  const [, yStr] = pos.split(/\s+/);
  const yVal = parseFloat(yStr || '50');
  if (yVal <= 35) return 'xMidYMin slice';
  if (yVal >= 65) return 'xMidYMax slice';
  return 'xMidYMid slice';
}

const CrownEtch: React.FC<{ color: string; glow: string; className?: string }> = ({
  color,
  glow,
  className = '',
}) => (
  <svg
    viewBox="0 0 64 40"
    fill="none"
    className={className}
    style={{ filter: glow }}
    aria-hidden="true"
  >
    <path
      d="M8 31L4 12L19 20L32 5L45 20L60 12L56 31H8Z"
      stroke={color}
      strokeWidth="2.1"
      strokeLinejoin="round"
      fill="rgba(255, 224, 150, 0.12)"
    />
    <path d="M11 35H53" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
    <circle cx="4" cy="10" r="2.2" fill={color} />
    <circle cx="32" cy="4" r="2.6" fill={color} />
    <circle cx="60" cy="10" r="2.2" fill={color} />
    <path
      d="M27 25.5L32 20.5L37 25.5L32 29.2L27 25.5Z"
      stroke={color}
      strokeWidth="1.4"
      fill={color}
      fillOpacity="0.45"
    />
  </svg>
);

const StarEtch: React.FC<{ color: string; size?: number; className?: string }> = ({
  color,
  size = 16,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 1.5L14.2 9.8L22.5 12L14.2 14.2L12 22.5L9.8 14.2L1.5 12L9.8 9.8L12 1.5Z"
      fill={color}
    />
  </svg>
);

const HeartEtch: React.FC<{ color: string; size?: number; filled?: boolean; className?: string }> = ({
  color,
  size = 18,
  filled = false,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={filled ? color : 'none'}
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 20.4C12 20.4 3.5 15.1 3.5 8.8C3.5 5.9 5.7 3.8 8.3 3.8C10 3.8 11.4 4.7 12 6.1C12.6 4.7 14 3.8 15.7 3.8C18.3 3.8 20.5 5.9 20.5 8.8C20.5 15.1 12 20.4 12 20.4Z"
      stroke={color}
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
  </svg>
);

export const AcrylicFrame: React.FC<AcrylicFrameProps> = ({
  frameId,
  titleLabel,
  letters,
  headlineText,
  signatureText,
  lightingMode,
  onInspect,
  onSendLove,
  compactControls = false,
  isLightbox = false,
}) => {
  const light = LIGHTING_STYLES[lightingMode];
  const isLit = lightingMode !== 'off';

  return (
    <article
      className={`group/frame relative flex flex-col items-center ${isLightbox ? 'w-full max-w-2xl' : 'w-full'}`}
      aria-label={`${titleLabel} LED acrylic keepsake frame`}
    >
      {/* Ambient wall glow cast behind the illuminated acrylic plate */}
      <div
        className={`pointer-events-none absolute -inset-x-6 -top-8 bottom-6 transition-opacity duration-500 ${
          isLit ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ background: light.wallHalo }}
        aria-hidden="true"
      />

      {/* Acrylic Glass Plate Container */}
      <div
        className={`relative z-10 w-full transition-transform duration-500 ${
          isLightbox ? '' : 'hover:-translate-y-0.5'
        }`}
      >
        <div
          className={`relative mx-auto overflow-hidden rounded-t-[26px] rounded-b-[4px] border-[2px] backdrop-blur-[2px] transition-all duration-500 ${
            isLit ? 'animate-led-breath' : ''
          }`}
          style={{
            borderColor: light.edgeColor,
            boxShadow: `${light.innerGlow}, ${light.outerShadow}`,
            background: light.plateBg,
            aspectRatio: '16 / 11.4',
          }}
        >
          {/* Chamfered acrylic thickness highlight along top & sides */}
          <div
            className="pointer-events-none absolute inset-[5px] rounded-t-[21px] rounded-b-[2px] border transition-colors duration-500"
            style={{
              borderColor: isLit
                ? lightingMode === 'white'
                  ? 'rgba(255, 250, 236, 0.36)'
                  : lightingMode === 'rose'
                    ? 'rgba(247, 208, 216, 0.36)'
                    : 'rgba(255, 224, 150, 0.32)'
                : 'rgba(255, 255, 255, 0.08)',
            }}
            aria-hidden="true"
          />

          {/* Subtle diagonal acrylic light reflection sweep */}
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden"
            aria-hidden="true"
          >
            <div className="animate-sheen-sweep absolute -inset-y-12 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(128deg, rgba(255, 248, 232, 0.08) 0%, rgba(255, 248, 232, 0) 32%, rgba(255, 248, 232, 0) 68%, rgba(255, 224, 150, 0.05) 100%)',
              }}
            />
          </div>

          {/* Inner composition: crown, etched hearts/stars, illustrated letters, engraved copy */}
          <div className="relative z-10 flex h-full flex-col items-center justify-between px-4 pt-4 pb-3 sm:px-7 sm:pt-5 sm:pb-4">
            {/* Top Etched Crown & Decorative Stars / Hearts */}
            <div className="relative flex w-full items-center justify-center">
              <div className="flex items-center gap-3 sm:gap-5">
                <StarEtch color={light.accentFill} size={14} className="opacity-85" />
                <HeartEtch color={light.accentFill} size={15} className="opacity-85" />
                <CrownEtch
                  color={light.strokeColor}
                  glow={light.crownGlow}
                  className="h-7 w-11 sm:h-9 sm:w-14"
                />
                <HeartEtch color={light.accentFill} size={15} className="opacity-85" />
                <StarEtch color={light.accentFill} size={14} className="opacity-85" />
              </div>

              <div className="pointer-events-none absolute top-0 left-1 hidden sm:block" aria-hidden="true">
                <StarEtch color={light.accentFill} size={11} className="opacity-55" />
              </div>
              <div className="pointer-events-none absolute top-0 right-1 hidden sm:block" aria-hidden="true">
                <StarEtch color={light.accentFill} size={11} className="opacity-55" />
              </div>
            </div>

            {/* GIANT ILLUSTRATION-FILLED LETTERS (MAMA or DAD) */}
            <div
              className={`my-auto flex w-full items-center justify-center ${
                frameId === 'mama' ? 'gap-1 sm:gap-1.5' : 'gap-2 px-4 sm:gap-3.5 sm:px-8'
              }`}
            >
              {letters.map((item, idx) => {
                const clipId = `${frameId}-${isLightbox ? 'lb' : 'main'}-clip-${idx}`;
                const glowFilterId = `${frameId}-${isLightbox ? 'lb' : 'main'}-glow-${idx}`;
                const viewW = item.letter === 'M' ? 116 : 98;
                const viewH = 122;

                return (
                  <div
                    key={item.id}
                    className="relative flex-1 transition-transform duration-300 hover:scale-[1.03]"
                    style={{ maxWidth: item.letter === 'M' ? '27%' : frameId === 'dad' ? '31%' : '23.5%' }}
                  >
                    <svg
                      viewBox={`0 0 ${viewW} ${viewH}`}
                      className="block h-auto w-full overflow-visible"
                      role="img"
                      aria-label={item.label || `Letter ${item.letter}`}
                    >
                      <defs>
                        <clipPath id={clipId}>
                          <text
                            x={viewW / 2}
                            y={viewH * 0.86}
                            textAnchor="middle"
                            fontFamily="'Archivo Black', 'Arial Black', sans-serif"
                            fontWeight="900"
                            fontSize="126"
                            textLength={viewW - 4}
                            lengthAdjust="spacingAndGlyphs"
                          >
                            {item.letter}
                          </text>
                        </clipPath>
                        <filter
                          id={glowFilterId}
                          x="-22%"
                          y="-22%"
                          width="144%"
                          height="144%"
                        >
                          <feGaussianBlur
                            stdDeviation={isLit ? '3.4' : '0.4'}
                            result="coloredBlur"
                          />
                          <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                      </defs>

                      <text
                        x={viewW / 2}
                        y={viewH * 0.86}
                        textAnchor="middle"
                        fontFamily="'Archivo Black', 'Arial Black', sans-serif"
                        fontWeight="900"
                        fontSize="126"
                        textLength={viewW - 4}
                        lengthAdjust="spacingAndGlyphs"
                        fill="#1A0A10"
                        fillOpacity="0.88"
                      >
                        {item.letter}
                      </text>

                      <g clipPath={`url(#${clipId})`}>
                        <image
                          href={item.src}
                          x="0"
                          y="0"
                          width={viewW}
                          height={viewH}
                          preserveAspectRatio={positionToPreserveAspect(item.objectPosition)}
                        />
                        <rect
                          x="0"
                          y="0"
                          width={viewW}
                          height={viewH}
                          fill={
                            lightingMode === 'gold'
                              ? 'rgba(245, 199, 107, 0.08)'
                              : lightingMode === 'rose'
                                ? 'rgba(235, 186, 194, 0.1)'
                                : lightingMode === 'candle'
                                  ? 'rgba(229, 145, 36, 0.12)'
                                  : lightingMode === 'off'
                                    ? 'rgba(36, 8, 17, 0.35)'
                                    : 'rgba(255, 248, 232, 0.06)'
                          }
                        />
                      </g>

                      <text
                        x={viewW / 2}
                        y={viewH * 0.86}
                        textAnchor="middle"
                        fontFamily="'Archivo Black', 'Arial Black', sans-serif"
                        fontWeight="900"
                        fontSize="126"
                        textLength={viewW - 4}
                        lengthAdjust="spacingAndGlyphs"
                        fill="none"
                        stroke={light.strokeColor}
                        strokeWidth={isLit ? '2.4' : '1.4'}
                        filter={isLit ? `url(#${glowFilterId})` : undefined}
                      >
                        {item.letter}
                      </text>
                    </svg>
                  </div>
                );
              })}
            </div>

            {/* Engraved Glowing Dedication Messages Inside the Acrylic Glass */}
            <div className="relative flex w-full flex-col items-center pt-1 text-center">
              <div className="mb-1.5 flex w-2/3 items-center justify-center gap-2 sm:mb-2">
                <span
                  className="h-[1px] flex-1 transition-colors duration-500"
                  style={{
                    background: isLit
                      ? `linear-gradient(90deg, transparent 0%, ${light.strokeColor} 100%)`
                      : 'rgba(255,255,255,0.16)',
                  }}
                />
                <HeartEtch color={light.accentFill} size={12} filled={isLit} className="shrink-0" />
                <span
                  className="h-[1px] flex-1 transition-colors duration-500"
                  style={{
                    background: isLit
                      ? `linear-gradient(90deg, ${light.strokeColor} 0%, transparent 100%)`
                      : 'rgba(255,255,255,0.16)',
                  }}
                />
              </div>

              <p
                className={`font-serif-luxury text-lg leading-tight font-semibold italic tracking-wide transition-all duration-500 sm:text-[1.4rem] ${light.textClass}`}
              >
                {headlineText}
              </p>
              <p
                className={`mt-0.5 text-[11px] font-medium tracking-[0.14em] uppercase transition-all duration-500 sm:mt-1 sm:text-xs ${light.textClass} opacity-95`}
              >
                {signatureText}
              </p>
            </div>
          </div>

          {/* Upward LED light-strip bleed entering the bottom edge of the acrylic */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 transition-opacity duration-500"
            style={{
              opacity: isLit ? 0.65 : 0,
              background:
                lightingMode === 'white'
                  ? 'linear-gradient(0deg, rgba(255,248,230,0.48) 0%, rgba(255,238,200,0.12) 45%, transparent 100%)'
                  : lightingMode === 'rose'
                    ? 'linear-gradient(0deg, rgba(244,198,208,0.5) 0%, rgba(229,152,170,0.14) 45%, transparent 100%)'
                    : lightingMode === 'candle'
                      ? 'linear-gradient(0deg, rgba(235,158,52,0.46) 0%, rgba(196,112,20,0.12) 45%, transparent 100%)'
                      : 'linear-gradient(0deg, rgba(255,212,118,0.52) 0%, rgba(245,180,68,0.14) 45%, transparent 100%)',
            }}
            aria-hidden="true"
          />
        </div>

        {/* Realistic Matte Black LED Rectangular Base Beneath the Frame */}
        <div className="relative z-20 mx-auto w-[92%] sm:w-[88%]">
          <div
            className="mx-auto h-[5px] w-[96%] rounded-t-sm transition-all duration-500"
            style={{
              background: light.slotGradient,
              boxShadow: isLit
                ? lightingMode === 'white'
                  ? '0 -4px 16px rgba(255,248,232,0.75)'
                  : lightingMode === 'rose'
                    ? '0 -4px 16px rgba(244,198,208,0.78)'
                    : '0 -4px 16px rgba(245,190,82,0.75)'
                : 'none',
            }}
            aria-hidden="true"
          />

          <div
            className="relative h-2.5 w-full rounded-t-[6px]"
            style={{
              background: 'linear-gradient(180deg, #27221F 0%, #171412 55%, #0D0B0A 100%)',
              boxShadow: isLit
                ? 'inset 0 1px 0 rgba(255, 224, 150, 0.38)'
                : 'inset 0 1px 0 rgba(255, 255, 255, 0.1)',
            }}
            aria-hidden="true"
          />

          <div
            className="relative flex h-9 w-full items-center justify-between rounded-b-[10px] border-t border-white/10 px-5 sm:h-11 sm:px-7"
            style={{
              background: 'linear-gradient(180deg, #1E1A18 0%, #120F0E 48%, #090706 100%)',
              boxShadow:
                '0 14px 28px rgba(0, 0, 0, 0.82), inset 0 -1px 0 rgba(255, 255, 255, 0.04)',
            }}
          >
            <span className="text-[10px] font-medium tracking-[0.22em] text-[#D8BE95]/75 uppercase">
              {titleLabel}
            </span>

            <span className="flex items-center gap-2" aria-hidden="true">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full border border-[#D8BE95]/30 transition-all duration-500"
                style={{
                  background: isLit
                    ? lightingMode === 'white'
                      ? 'rgba(255,246,222,0.85)'
                      : lightingMode === 'rose'
                        ? 'rgba(247,208,216,0.88)'
                        : 'rgba(245,199,107,0.85)'
                    : 'rgba(255,255,255,0.06)',
                  boxShadow: isLit ? '0 0 8px rgba(245,199,107,0.75)' : 'none',
                }}
              />
            </span>
          </div>

          {/* Soft Light Pool Reflection */}
          <div
            className="pointer-events-none mx-auto -mt-1 h-12 w-[114%] -translate-x-[6%] rounded-[100%] transition-all duration-500 sm:h-16"
            style={{ background: light.tablePool }}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Clean keepsake controls beneath the frame base (no photo upload buttons) */}
      {!compactControls && (
        <div className="relative z-20 -mt-3 flex flex-wrap items-center justify-center gap-3 text-xs sm:-mt-5">
          {onInspect && (
            <button
              type="button"
              onClick={() => onInspect(frameId)}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#E5B75C]/45 bg-[#330D19]/90 px-4 py-2 font-medium whitespace-nowrap text-[#FAF2E6] transition-colors hover:border-[#F6D88C]/80 hover:bg-[#4E1627]"
              aria-label={`Inspect ${titleLabel} frame close-up`}
            >
              <Maximize2 className="h-3.5 w-3.5 text-[#F6D88C]" />
              <span>View Close-Up</span>
            </button>
          )}

          {onSendLove && (
            <button
              type="button"
              onClick={onSendLove}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#EBBAC2]/35 bg-[#260912]/80 px-4 py-2 font-medium whitespace-nowrap text-[#F3DFE1] transition-colors hover:border-[#F6D88C]/60 hover:text-[#FFF8EE]"
            >
              <Heart className="h-3.5 w-3.5 fill-[#EBBAC2] text-[#EBBAC2]" />
              <span>Love {titleLabel === 'MAMA' ? 'Ammi' : 'Abu'}</span>
            </button>
          )}
        </div>
      )}
    </article>
  );
};
