import { useEffect, useMemo, useRef, useState } from 'react';
import { Lightbulb, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import {
  DEFAULT_DAD_LETTERS,
  DEFAULT_MAMA_LETTERS,
  DEFAULT_MEMORIES,
  FLORAL_ISLAMIC_MAROON_BG,
  MEMORY_QUOTE_CARDS,
} from './data/defaults';
import {
  loadKeepsakeValue,
  processImageFile,
  removeKeepsakeValue,
  saveKeepsakeValue,
  STORAGE_KEYS,
} from './lib/photoStorage';
import { ambientMusic } from './lib/ambientMusic';
import {
  FrameId,
  LetterPhotoConfig,
  LightingMode,
  MemoryPhoto,
  PersonalPhotoKey,
  PersonalPhotosState,
} from './types/keepsake';
import { WelcomeScreen } from './components/WelcomeScreen';
import { HeartBurst } from './components/HeartBurst';
import { AmbientStars } from './components/AmbientStars';
import { AcrylicFrame } from './components/AcrylicFrame';
import { FrameLightbox } from './components/FrameLightbox';
import { PersonalizePhotosPanel } from './components/PersonalizePhotosPanel';
import { ParentSections } from './components/ParentSections';
import { MemoriesGallery } from './components/MemoriesGallery';
import { HeartfeltLetter } from './components/HeartfeltLetter';
import { IslamicDuasSection } from './components/IslamicDuasSection';
import { SurpriseGift } from './components/SurpriseGift';
import { FinalSurprise } from './components/FinalSurprise';

const LIGHTING_OPTIONS: { id: LightingMode; label: string }[] = [
  { id: 'gold', label: 'Warm Gold' },
  { id: 'white', label: 'Warm White' },
  { id: 'rose', label: 'Soft Rose' },
  { id: 'candle', label: 'Soft Candle' },
  { id: 'off', label: 'Light Off' },
];

const PHOTO_LABELS: Record<PersonalPhotoKey, string> = {
  mother: "Mother's Photo",
  father: "Father's Photo",
  family: 'Family Photo',
  withMother: 'Photo with Mother',
  withFather: 'Photo with Father',
};

export function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [heartBurstKey, setHeartBurstKey] = useState(0);
  const [personalPhotos, setPersonalPhotos] = useState<PersonalPhotosState>({});
  const [lightingMode, setLightingMode] = useState<LightingMode>('gold');
  const [ameenCount, setAmeenCount] = useState<number>(0);
  const [inspectedFrame, setInspectedFrame] = useState<FrameId | null>(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [volume, setVolume] = useState(0.28);
  const [toast, setToast] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3200);
  };

  const triggerHearts = () => {
    setHeartBurstKey((prev) => prev + 1);
  };

  useEffect(() => {
    let active = true;
    const hydrate = async () => {
      const [savedPhotos, savedLight, savedAmeen] = await Promise.all([
        loadKeepsakeValue<PersonalPhotosState>(STORAGE_KEYS.personalPhotos),
        loadKeepsakeValue<LightingMode>(STORAGE_KEYS.lighting),
        loadKeepsakeValue<number>(STORAGE_KEYS.ameenCount),
      ]);
      if (!active) return;
      if (savedPhotos) setPersonalPhotos(savedPhotos);
      if (savedLight) setLightingMode(savedLight);
      if (typeof savedAmeen === 'number' && savedAmeen >= 0) setAmeenCount(savedAmeen);
    };
    void hydrate();

    return () => {
      active = false;
      ambientMusic.stop();
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (showWelcome) {
      document.body.style.overflow = 'hidden';
    } else if (!inspectedFrame) {
      document.body.style.overflow = '';
    }
    return () => {
      if (showWelcome) document.body.style.overflow = '';
    };
  }, [showWelcome, inspectedFrame]);

  // Dynamically map uploaded photos into the MAMA and DAD glowing LED frames,
  // falling back smoothly to the original illustrations when nothing is uploaded.
  const mamaLetters = useMemo<LetterPhotoConfig[]>(() => {
    const motherSrc = personalPhotos.mother;
    const withMotherSrc = personalPhotos.withMother;
    const familySrc = personalPhotos.family;

    return DEFAULT_MAMA_LETTERS.map((item, idx) => {
      if (idx === 0 && motherSrc) {
        return { ...item, src: motherSrc, objectPosition: '50% 25%' };
      }
      if (idx === 1 && (withMotherSrc || motherSrc)) {
        return { ...item, src: withMotherSrc || motherSrc!, objectPosition: '50% 25%' };
      }
      if (idx === 2 && (motherSrc || withMotherSrc)) {
        return { ...item, src: motherSrc || withMotherSrc!, objectPosition: '50% 25%' };
      }
      if (idx === 3 && (familySrc || withMotherSrc || motherSrc)) {
        return {
          ...item,
          src: familySrc || withMotherSrc || motherSrc!,
          objectPosition: '50% 25%',
        };
      }
      return item;
    });
  }, [personalPhotos]);

  const dadLetters = useMemo<LetterPhotoConfig[]>(() => {
    const fatherSrc = personalPhotos.father;
    const withFatherSrc = personalPhotos.withFather;
    const familySrc = personalPhotos.family;

    return DEFAULT_DAD_LETTERS.map((item, idx) => {
      if (idx === 0 && fatherSrc) {
        return { ...item, src: fatherSrc, objectPosition: '50% 25%' };
      }
      if (idx === 1 && (withFatherSrc || fatherSrc)) {
        return { ...item, src: withFatherSrc || fatherSrc!, objectPosition: '50% 25%' };
      }
      if (idx === 2 && (familySrc || fatherSrc || withFatherSrc)) {
        return {
          ...item,
          src: familySrc || fatherSrc || withFatherSrc!,
          objectPosition: '50% 25%',
        };
      }
      return item;
    });
  }, [personalPhotos]);

  const resolvedMemories = useMemo<MemoryPhoto[]>(() => {
    return DEFAULT_MEMORIES.map((item) => {
      if (item.id === 'mem-family-art' && personalPhotos.family) {
        return {
          ...item,
          src: personalPhotos.family,
          dateLabel: 'Personal Photo',
          objectPosition: '50% 28%',
        };
      }
      if (item.id === 'mem-mama-art' && personalPhotos.mother) {
        return {
          ...item,
          src: personalPhotos.mother,
          dateLabel: 'Personal Photo',
          objectPosition: '50% 25%',
        };
      }
      if (item.id === 'mem-dad-art' && personalPhotos.father) {
        return {
          ...item,
          src: personalPhotos.father,
          dateLabel: 'Personal Photo',
          objectPosition: '50% 25%',
        };
      }
      if (item.id === 'mem-home-tea' && (personalPhotos.withMother || personalPhotos.withFather)) {
        const isMother = Boolean(personalPhotos.withMother);
        return {
          ...item,
          src: (personalPhotos.withMother || personalPhotos.withFather)!,
          title: isMother ? 'A Special Moment With Ammi' : 'A Special Moment With Abu',
          dateLabel: 'Personal Photo',
          category: isMother ? 'ammi' : 'abu',
          objectPosition: '50% 25%',
        };
      }
      return item;
    });
  }, [personalPhotos]);

  const handleUploadPersonalPhoto = async (key: PersonalPhotoKey, file: File) => {
    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file.');
      return;
    }
    try {
      const dataUrl = await processImageFile(file, 1400);
      const next: PersonalPhotosState = { ...personalPhotos, [key]: dataUrl };
      setPersonalPhotos(next);
      await saveKeepsakeValue(STORAGE_KEYS.personalPhotos, next);
      triggerHearts();
      showToast(`Saved ${PHOTO_LABELS[key]} across your keepsake gift ❤️`);
    } catch {
      showToast('Could not read that image. Please try another photo.');
    }
  };

  const handleRemovePersonalPhoto = async (key: PersonalPhotoKey) => {
    const next: PersonalPhotosState = { ...personalPhotos };
    delete next[key];
    setPersonalPhotos(next);
    await saveKeepsakeValue(STORAGE_KEYS.personalPhotos, next);
    showToast(`Removed ${PHOTO_LABELS[key]} — restored default illustration`);
  };

  const handleResetAllPhotos = async () => {
    setPersonalPhotos({});
    await removeKeepsakeValue(STORAGE_KEYS.personalPhotos);
    showToast('All slots restored to the original illustrations');
  };

  const handleEnterFromWelcome = async (startMusic: boolean) => {
    setShowWelcome(false);
    triggerHearts();
    if (startMusic && !isMusicPlaying) {
      await ambientMusic.start();
      ambientMusic.setVolume(volume);
      setIsMusicPlaying(true);
    }
  };

  const handleToggleMusic = async () => {
    if (isMusicPlaying) {
      ambientMusic.stop();
      setIsMusicPlaying(false);
    } else {
      await ambientMusic.start();
      ambientMusic.setVolume(volume);
      setIsMusicPlaying(true);
    }
  };

  const handleVolumeChange = (next: number) => {
    setVolume(next);
    ambientMusic.setVolume(next);
  };

  const handleChangeLighting = (mode: LightingMode) => {
    setLightingMode(mode);
    void saveKeepsakeValue(STORAGE_KEYS.lighting, mode);
  };

  const handleSayAmeen = () => {
    const next = ameenCount + 1;
    setAmeenCount(next);
    void saveKeepsakeValue(STORAGE_KEYS.ameenCount, next);
    triggerHearts();
    showToast('Ameen! May Allah bless Ammi & Abu always.');
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#240811] text-[#FAF2E6]">
      {/* Fixed Royal Floral Islamic Maroon Background */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <img
          src={FLORAL_ISLAMIC_MAROON_BG}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 75% 55% at 50% 18%, rgba(229, 183, 92, 0.14) 0%, rgba(56, 14, 27, 0.54) 48%, rgba(30, 6, 14, 0.86) 100%)',
          }}
        />
      </div>

      {/* Gentle Drifting Soft-Pink Hearts, Stars & Golden Motes */}
      <AmbientStars />

      {/* Interactive Heart Burst Animation Overlay */}
      <HeartBurst burstKey={heartBurstKey} />

      {/* Full-Viewport Welcome Screen for Ammi & Abu */}
      {showWelcome && (
        <WelcomeScreen
          familyPhoto={personalPhotos.family}
          onEnter={(withMusic) => void handleEnterFromWelcome(withMusic)}
        />
      )}

      {/* Clean 3-Zone Top Navigation Bar */}
      <header
        className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#E5B75C]/25 bg-[#240811]/90 backdrop-blur-md'
            : 'bg-gradient-to-b from-[#240811]/92 via-[#240811]/45 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-8 px-5 sm:px-8">
          <a
            href="#top"
            className="font-serif-luxury shrink-0 text-xl font-semibold tracking-wide whitespace-nowrap text-[#FFF4DC] sm:text-2xl"
          >
            Ammi &amp; Abu
          </a>

          <nav
            className="hidden items-center gap-6 text-sm font-medium text-[#EBD6D8] md:flex"
            aria-label="Section navigation"
          >
            <a href="#frames" className="shrink-0 whitespace-nowrap transition-colors hover:text-[#F6D88C]">
              Frames
            </a>
            <a href="#personalize" className="shrink-0 whitespace-nowrap transition-colors hover:text-[#F6D88C]">
              Personalize
            </a>
            <a href="#mother" className="shrink-0 whitespace-nowrap transition-colors hover:text-[#F6D88C]">
              Ammi &amp; Abu
            </a>
            <a href="#memories" className="shrink-0 whitespace-nowrap transition-colors hover:text-[#F6D88C]">
              Memories
            </a>
            <a href="#duas" className="shrink-0 whitespace-nowrap transition-colors hover:text-[#F6D88C]">
              Duas
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => void handleToggleMusic()}
              className={`inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium whitespace-nowrap transition-all ${
                isMusicPlaying
                  ? 'border-[#F6D88C]/80 bg-[#E5B75C] text-[#240811]'
                  : 'border-[#E5B75C]/45 bg-[#3B0F1D]/85 text-[#FAF2E6] hover:border-[#F6D88C] hover:bg-[#4E1627]'
              }`}
              aria-pressed={isMusicPlaying}
            >
              {isMusicPlaying ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5 fill-current" />
              )}
              <span>{isMusicPlaying ? 'Pause Music' : 'Play Music'}</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10 pt-24 sm:pt-28">
        {/* WELCOME HEADER + GLOWING MAMA & DAD LED ACRYLIC FRAMES */}
        <section
          id="frames"
          className="relative mx-auto max-w-[1380px] scroll-mt-24 px-5 pb-12 sm:px-8 lg:pb-16"
        >
          <div className="mx-auto mb-10 max-w-3xl text-center lg:mb-12">
            <h1 className="font-serif-luxury led-text-gold text-balance text-3xl leading-[1.15] font-semibold tracking-tight sm:text-5xl lg:text-[3.5rem]">
              To the Two Most Special People in My Life ❤️
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-balance text-base leading-relaxed text-[#F4E1E3] sm:text-lg">
              “Dear Ammi and Abu, this little surprise is made with all my love.”
            </p>
          </div>

          <div className="relative mx-auto">
            <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-2 lg:gap-10 xl:gap-14">
              <AcrylicFrame
                frameId="mama"
                titleLabel="MAMA"
                letters={mamaLetters}
                headlineText="To the best Mom in the world."
                signatureText="Love from Fasiha ❤️"
                lightingMode={lightingMode}
                onInspect={(fid) => setInspectedFrame(fid)}
                onSendLove={() => {
                  triggerHearts();
                  showToast('Sending all my love to Ammi ❤️');
                }}
              />

              <AcrylicFrame
                frameId="dad"
                titleLabel="DAD"
                letters={dadLetters}
                headlineText="To the best Dad in the world."
                signatureText="Love from Fasiha ❤️"
                lightingMode={lightingMode}
                onInspect={(fid) => setInspectedFrame(fid)}
                onSendLove={() => {
                  triggerHearts();
                  showToast('Sending all my love to Abu ❤️');
                }}
              />
            </div>

            <div
              className="wood-shelf-surface pointer-events-none relative z-0 mx-auto -mt-[4.85rem] hidden h-[4.5rem] w-[103%] -translate-x-[1.5%] rounded-xl border-t border-[#E5B75C]/28 lg:block"
              aria-hidden="true"
            />
          </div>

          {/* Clean LED Glow Mode Switcher & Volume Control */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:mt-8 sm:flex-row sm:flex-wrap">
            <div
              className="inline-flex flex-wrap items-center justify-center gap-1 rounded-lg border border-[#E5B75C]/25 bg-[#2E0B16]/90 p-1"
              role="group"
              aria-label="LED frame lighting mode"
            >
              <span className="inline-flex items-center gap-1.5 px-2.5 text-xs font-medium text-[#E5B75C]">
                <Lightbulb className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Glow</span>
              </span>
              {LIGHTING_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleChangeLighting(opt.id)}
                  className={`min-h-[36px] cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    lightingMode === opt.id
                      ? 'bg-[#E5B75C] text-[#240811]'
                      : 'text-[#EBD6D8] hover:text-[#FFF8EE]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {isMusicPlaying && (
              <label className="inline-flex items-center gap-2.5 rounded-lg border border-[#E5B75C]/25 bg-[#2E0B16]/90 px-3.5 py-2 text-xs text-[#EBD6D8]">
                {volume === 0 ? (
                  <VolumeX className="h-3.5 w-3.5 text-[#DFC4C8]" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5 text-[#F6D88C]" />
                )}
                <span>Volume</span>
                <input
                  type="range"
                  min={0}
                  max={0.5}
                  step={0.02}
                  value={volume}
                  onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                  className="h-1 w-20 cursor-pointer accent-[#E5B75C]"
                  aria-label="Background music volume"
                />
              </label>
            )}
          </div>
        </section>

        {/* REUSABLE PERSONALIZATION PANEL WITH ALL 5 SEPARATE UPLOAD BUTTONS & LIVE PREVIEWS */}
        <PersonalizePhotosPanel
          photos={personalPhotos}
          onUploadPhoto={(key, file) => void handleUploadPersonalPhoto(key, file)}
          onRemovePhoto={(key) => void handleRemovePersonalPhoto(key)}
          onResetAll={() => void handleResetAllPhotos()}
        />

        {/* SEPARATE SECTIONS FOR MOTHER (AMMI) & FATHER (ABU) */}
        <ParentSections
          photos={personalPhotos}
          onUploadPhoto={(key, file) => void handleUploadPersonalPhoto(key, file)}
          onRemovePhoto={(key) => void handleRemovePersonalPhoto(key)}
          onTriggerHearts={triggerHearts}
        />

        {/* OUR BEAUTIFUL MEMORIES (ILLUSTRATIONS/UPLOADED PHOTOS + DECORATIVE QUOTE CARDS) */}
        <MemoriesGallery
          memories={resolvedMemories}
          quoteCards={MEMORY_QUOTE_CARDS}
          onCopyQuote={(title) => showToast(`Copied "${title}"`)}
        />

        <div className="mx-auto max-w-[1240px] px-5 sm:px-8" aria-hidden="true">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#E5B75C]/35 to-transparent" />
        </div>

        {/* HEARTFELT LETTER FOR BOTH PARENTS */}
        <HeartfeltLetter
          familyPhoto={personalPhotos.family}
          onSendLove={() => {
            triggerHearts();
            showToast('With all my love to Ammi & Abu ❤️');
          }}
        />

        {/* ISLAMIC DUAS FOR PARENTS WITH URDU TRANSLATIONS */}
        <IslamicDuasSection
          ameenCount={ameenCount}
          onSayAmeen={handleSayAmeen}
          onCopySuccess={(duaTitle) => showToast(`Copied "${duaTitle}"`)}
        />

        {/* SURPRISE GIFT REVEAL WITH HEART BURST */}
        <SurpriseGift onRevealHearts={triggerHearts} />

        {/* ELEGANT FINAL THANK YOU PAGE */}
        <FinalSurprise
          onSendHearts={() => {
            triggerHearts();
            showToast('Showering love & duas on Ammi and Abu ❤️');
          }}
          onReplayWelcome={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setShowWelcome(true);
          }}
        />
      </main>

      <footer className="relative z-10 border-t border-[#E5B75C]/20 bg-[#1B060C] px-5 py-8 text-center">
        <p className="text-xs text-[#DFC4C8]">
          To the Two Most Special People in My Life · Crafted with love by Fasiha ❤️
        </p>
      </footer>

      <FrameLightbox
        frameId={inspectedFrame}
        mamaLetters={mamaLetters}
        dadLetters={dadLetters}
        lightingMode={lightingMode}
        onChangeLighting={handleChangeLighting}
        onClose={() => setInspectedFrame(null)}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-[#F6D88C]/50 bg-[#330D19]/95 px-5 py-2.5 text-sm font-medium whitespace-nowrap text-[#FAF2E6] shadow-2xl backdrop-blur-md"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
