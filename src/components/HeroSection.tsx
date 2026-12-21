import { MessageCircle, ArrowRight } from 'lucide-react';
import type { Language } from '../types/store';
import { HERO_IMAGE, UI_COPY } from '../data/content';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  lang: Language;
}

export function HeroSection({ lang }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative w-full border-b border-[#ECE2CE] bg-[#FFFDF7]"
    >
      <div className="mx-auto grid max-w-7xl items-stretch gap-8 px-4 py-10 sm:px-6 md:py-14 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
        {/* Left Copy Column */}
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-sm font-medium text-[#6A1B1A]">
            {UI_COPY.heroKicker[lang]}
          </p>

          <h1 className="font-display mt-4 text-[clamp(2.15rem,4vw,3.5rem)] font-bold leading-[1.15] tracking-tight text-[#6A1B1A] [text-wrap:balance]">
            {UI_COPY.heroTitle[lang]}
          </h1>

          <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#5F4A47]">
            {UI_COPY.heroSubtitle[lang]}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#products"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#E65100] px-7 py-3 text-base font-semibold text-[#FFFDF7] hover:bg-[#C24100] transition-colors whitespace-nowrap"
            >
              <span>{UI_COPY.heroExploreBtn[lang]}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={buildGeneralWhatsAppUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#6A1B1A] bg-transparent px-7 py-3 text-base font-semibold text-[#6A1B1A] hover:bg-[#6A1B1A] hover:text-[#FFFDF7] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{UI_COPY.heroWhatsAppBtn[lang]}</span>
            </a>
          </div>

          <p className="mt-5 text-sm text-[#5F4A47]">
            {UI_COPY.heroTrustNote[lang]}
          </p>
        </div>

        {/* Right Sanctuary Visual */}
        <div className="lg:col-span-6">
          <div className="relative h-full min-h-[260px] sm:min-h-[360px] lg:min-h-[420px] w-full overflow-hidden rounded-2xl border border-[#ECE2CE] bg-[#F7F2E7]">
            <ResilientImage
              src={HERO_IMAGE}
              alt={
                lang === 'en'
                  ? 'Peaceful Indian home temple pooja shelf with brass diya, marigold petals, and carved teakwood Akhand Ramayan audio player'
                  : 'पीतल के दीये, गेंदे के फूल और नक्काशीदार लकड़ी के अखंड रामायण ऑडियो प्लेयर के साथ शांत घर का मंदिर'
              }
              loading="eager"
              className="h-full w-full object-cover"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#2C1A18]/65 via-[#2C1A18]/20 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[#FFFDF7]">
              <p className="text-sm font-medium drop-shadow-sm">
                {lang === 'en'
                  ? 'Teakwood Akhand Ramayan Series · Pre-loaded & Ready'
                  : 'टीकवुड अखंड रामायण श्रृंखला · पूर्व-लोडेड व तैयार'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Heritage Strip Below Hero Split */}
      <div className="border-t border-[#ECE2CE] bg-[#F7F2E7]/70">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-[#ECE2CE] sm:grid-cols-4 sm:divide-y-0">
          {[
            {
              value: '18,000+',
              label: lang === 'en' ? 'Devotee Homes Served' : 'संतुष्ट भक्त परिवार',
            },
            {
              value: '50+',
              label: lang === 'en' ? 'Sacred Mantras & Paths' : 'पावन मंत्र व पाठ',
            },
            {
              value: lang === 'en' ? '1 Year' : '1 वर्ष',
              label: lang === 'en' ? 'Replacement Warranty' : 'रिप्लेसमेंट वारंटी',
            },
            {
              value: 'COD',
              label: lang === 'en' ? 'Across 19,000+ Pin Codes' : 'संपूर्ण भारत में उपलब्ध',
            },
          ].map((stat) => (
            <div key={stat.label} className="px-4 py-4 text-center sm:py-5">
              <div className="font-display tabular-nums text-xl sm:text-2xl font-bold text-[#6A1B1A]">
                {stat.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-[#5F4A47]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
