import { Pause, Play, Volume2, VolumeX, MessageCircle } from 'lucide-react';
import type { Language, Product } from '../types/store';
import { UI_COPY } from '../data/content';
import { buildProductOrderWhatsAppUrl, formatINR, formatTimeMMSS } from '../utils/whatsapp';

interface AudioPlayerBarProps {
  lang: Language;
  activeProduct: Product | null;
  isPlaying: boolean;
  elapsedSec: number;
  isMuted: boolean;
  onTogglePlay: (product: Product) => void;
  onToggleMute: () => void;
  onSeek: (seconds: number) => void;
  defaultProduct: Product;
}

export function AudioPlayerBar({
  lang,
  activeProduct,
  isPlaying,
  elapsedSec,
  isMuted,
  onTogglePlay,
  onToggleMute,
  onSeek,
  defaultProduct,
}: AudioPlayerBarProps) {
  const current = activeProduct ?? defaultProduct;
  const duration = current.audioSample.durationSec;
  const progressPct = duration > 0 ? Math.min(100, (elapsedSec / duration) * 100) : 0;

  return (
    <div
      id="audio-samples"
      className="scroll-mt-24 mb-8 rounded-xl border border-[#ECE2CE] bg-[#F7F2E7] p-4 sm:p-5"
      aria-label={UI_COPY.audioPreviewTitle[lang]}
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Left: Play/Pause + Track Info */}
        <div className="flex items-center gap-3.5 min-w-0">
          <button
            type="button"
            onClick={() => onTogglePlay(current)}
            aria-label={
              isPlaying
                ? `${UI_COPY.pauseSample[lang]} — ${current.name[lang]}`
                : `${UI_COPY.listenSample[lang]} — ${current.name[lang]}`
            }
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#6A1B1A] text-[#FFFDF7] hover:bg-[#E65100] transition-colors cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Play className="h-5 w-5 ml-0.5" aria-hidden="true" />
            )}
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#E65100]">
                {isPlaying
                  ? lang === 'en'
                    ? 'Now playing sample'
                    : 'ऑडियो नमूना चल रहा है'
                  : UI_COPY.audioPreviewTitle[lang]}
              </span>
              {isPlaying && (
                <span className="inline-flex h-3 items-end gap-0.5" aria-hidden="true">
                  <span className="audio-wave-bar h-3 w-0.5 rounded-full bg-[#E65100]" style={{ animationDelay: '0ms' }} />
                  <span className="audio-wave-bar h-3 w-0.5 rounded-full bg-[#6A1B1A]" style={{ animationDelay: '180ms' }} />
                  <span className="audio-wave-bar h-3 w-0.5 rounded-full bg-[#D4AF37]" style={{ animationDelay: '320ms' }} />
                  <span className="audio-wave-bar h-3 w-0.5 rounded-full bg-[#E65100]" style={{ animationDelay: '120ms' }} />
                </span>
              )}
            </div>
            <p className="font-display truncate text-base font-bold text-[#6A1B1A]">
              {activeProduct
                ? activeProduct.audioSample.title[lang]
                : current.audioSample.title[lang]}
            </p>
            <p className="truncate text-xs text-[#5F4A47]">
              {activeProduct ? current.name[lang] : UI_COPY.audioPreviewIdle[lang]}
            </p>
          </div>
        </div>

        {/* Middle: Scrubber Bar */}
        <div className="flex flex-1 items-center gap-3 lg:max-w-sm">
          <span className="tabular-nums w-9 text-right text-xs font-medium text-[#5F4A47]">
            {formatTimeMMSS(elapsedSec)}
          </span>
          <input
            type="range"
            min={0}
            max={duration}
            step={1}
            value={Math.min(duration, Math.floor(elapsedSec))}
            onChange={(e) => onSeek(Number(e.target.value))}
            aria-label={lang === 'en' ? 'Audio sample progress' : 'ऑडियो प्रगति'}
            className="h-2 flex-1 cursor-pointer appearance-none rounded-full bg-[#ECE2CE] accent-[#E65100]"
            style={{
              background: `linear-gradient(to right, #E65100 ${progressPct}%, #ECE2CE ${progressPct}%)`,
            }}
          />
          <span className="tabular-nums w-9 text-xs font-medium text-[#5F4A47]">
            {formatTimeMMSS(duration)}
          </span>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={
              isMuted
                ? lang === 'en'
                  ? 'Unmute audio sample'
                  : 'ध्वनि चालू करें'
                : lang === 'en'
                ? 'Mute audio sample'
                : 'ध्वनि बंद करें'
            }
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#ECE2CE] bg-[#FFFDF7] text-[#6A1B1A] hover:border-[#D4AF37] cursor-pointer"
          >
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>

        {/* Right: Quick WhatsApp Order */}
        <div className="flex shrink-0 items-center">
          <a
            href={buildProductOrderWhatsAppUrl(current, lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-[#6A1B1A] bg-[#FFFDF7] px-4 text-sm font-semibold text-[#6A1B1A] hover:bg-[#6A1B1A] hover:text-[#FFFDF7] transition-colors whitespace-nowrap lg:w-auto"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>
              {UI_COPY.orderWhatsApp[lang]} · <span className="tabular-nums">{formatINR(current.price)}</span>
            </span>
          </a>
        </div>
      </div>

      <p className="mt-3 text-xs text-[#5F4A47]">{UI_COPY.audioNote[lang]}</p>
    </div>
  );
}
