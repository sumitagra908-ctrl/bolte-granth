import {
  BadgeCheck,
  CreditCard,
  HandCoins,
  ScrollText,
  ShieldCheck,
  Star,
  Truck,
  Users,
  Volume2,
} from 'lucide-react';
import type { Language } from '../types/store';
import {
  TESTIMONIALS,
  TRUST_STRIP,
  UI_COPY,
  WHY_CHOOSE_US,
} from '../data/content';

interface TrustSectionsProps {
  lang: Language;
}

export function TrustSections({ lang }: TrustSectionsProps) {
  const renderPillarIcon = (icon: 'sound' | 'scroll' | 'users' | 'shield') => {
    switch (icon) {
      case 'sound':
        return <Volume2 className="h-6 w-6 text-[#E65100]" aria-hidden="true" />;
      case 'scroll':
        return <ScrollText className="h-6 w-6 text-[#E65100]" aria-hidden="true" />;
      case 'users':
        return <Users className="h-6 w-6 text-[#E65100]" aria-hidden="true" />;
      case 'shield':
        return <ShieldCheck className="h-6 w-6 text-[#E65100]" aria-hidden="true" />;
    }
  };

  const renderBadgeIcon = (icon: 'upi' | 'cod' | 'shipping' | 'authentic') => {
    switch (icon) {
      case 'upi':
        return <CreditCard className="h-5 w-5 text-[#6A1B1A]" aria-hidden="true" />;
      case 'cod':
        return <HandCoins className="h-5 w-5 text-[#6A1B1A]" aria-hidden="true" />;
      case 'shipping':
        return <Truck className="h-5 w-5 text-[#6A1B1A]" aria-hidden="true" />;
      case 'authentic':
        return <BadgeCheck className="h-5 w-5 text-[#6A1B1A]" aria-hidden="true" />;
    }
  };

  return (
    <>
      {/* Trust Strip Badges */}
      <section
        aria-label={lang === 'en' ? 'Payment and shipping assurances' : 'भुगतान व डिलीवरी आश्वासन'}
        className="border-y border-[#ECE2CE] bg-[#F7F2E7]"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {TRUST_STRIP.map((badge) => (
            <div
              key={badge.id}
              className="flex items-center gap-3.5 rounded-lg border border-[#ECE2CE] bg-[#FFFDF7] px-4 py-3.5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F3E5B5]/55">
                {renderBadgeIcon(badge.icon)}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#6A1B1A] leading-snug">
                  {badge.title[lang]}
                </p>
                <p className="text-xs text-[#5F4A47] mt-0.5">{badge.detail[lang]}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section
        aria-labelledby="why-choose-heading"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="text-center max-w-2xl mx-auto">
          <h2
            id="why-choose-heading"
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#6A1B1A] [text-wrap:balance]"
          >
            {UI_COPY.whyHeading[lang]}
          </h2>
          <div className="mx-auto mt-3 h-0.5 w-16 bg-[#D4AF37]" aria-hidden="true" />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((pillar) => (
            <div
              key={pillar.id}
              className="flex flex-col rounded-xl border border-[#ECE2CE] bg-[#FFFDF7] p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#D4AF37]/50 bg-[#F7F2E7]">
                {renderPillarIcon(pillar.icon)}
              </div>
              <h3 className="font-display mt-4 text-lg font-bold text-[#6A1B1A]">
                {pillar.title[lang]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5F4A47]">
                {pillar.description[lang]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Testimonials */}
      <section
        aria-labelledby="testimonials-heading"
        className="border-t border-[#ECE2CE] bg-[#F7F2E7]/65"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <h2
              id="testimonials-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#6A1B1A] [text-wrap:balance]"
            >
              {UI_COPY.testimonialsHeading[lang]}
            </h2>
            <p className="mt-2 text-base text-[#5F4A47]">
              {lang === 'en'
                ? 'Trusted by households, senior citizens, and temple committees across India.'
                : 'देश भर के परिवारों, वरिष्ठ नागरिकों एवं मंदिर समितियों का विश्वास।'}
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((review) => (
              <blockquote
                key={review.id}
                className="flex h-full flex-col rounded-xl border border-[#ECE2CE] bg-[#FFFDF7] p-6"
              >
                <div
                  className="flex items-center gap-0.5 text-[#D4AF37]"
                  aria-label={lang === 'en' ? '5 out of 5 stars' : '5 में से 5 सितारे'}
                >
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star key={idx} className="h-4 w-4 fill-[#D4AF37]" aria-hidden="true" />
                  ))}
                </div>

                <p className="mt-4 flex-1 text-base leading-relaxed text-[#2C1A18]">
                  “{review.quote[lang]}”
                </p>

                <footer className="mt-5 border-t border-[#ECE2CE] pt-4">
                  <p className="font-display text-base font-bold text-[#6A1B1A]">
                    {review.name[lang]}
                  </p>
                  <p className="mt-0.5 text-xs text-[#5F4A47]">
                    {review.role[lang]}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#E65100]">
                    {review.product[lang]}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
