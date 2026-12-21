import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { Language } from '../types/store';
import { UI_COPY } from '../data/content';
import {
  buildGeneralWhatsAppUrl,
  WHATSAPP_DISPLAY_NUMBER,
} from '../utils/whatsapp';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  return (
    <footer
      id="contact"
      className="scroll-mt-16 border-t border-[#D4AF37]/40 bg-[#4E1211] text-[#FFFDF7]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Brand Column */}
        <div className="lg:col-span-5">
          <p className="font-display text-2xl font-bold text-[#F3E5B5]">
            {UI_COPY.brandName[lang]}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#FFFDF7]/85">
            {UI_COPY.footerTagline[lang]}
          </p>
          <a
            href={buildGeneralWhatsAppUrl(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E65100] px-5 text-sm font-semibold text-[#FFFDF7] hover:bg-[#C24100] transition-colors"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{UI_COPY.heroWhatsAppBtn[lang]}</span>
          </a>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-3">
          <h3 className="font-display text-base font-bold text-[#F3E5B5]">
            {lang === 'en' ? 'Quick Links' : 'त्वरित लिंक'}
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[#FFFDF7]/85">
            <li>
              <a href="#home" className="hover:text-[#F3E5B5] transition-colors">
                {UI_COPY.navHome[lang]}
              </a>
            </li>
            <li>
              <a href="#products" className="hover:text-[#F3E5B5] transition-colors">
                {UI_COPY.navProducts[lang]}
              </a>
            </li>
            <li>
              <a href="#audio-samples" className="hover:text-[#F3E5B5] transition-colors">
                {UI_COPY.navAudio[lang]}
              </a>
            </li>
            <li>
              <a href="#bulk-orders" className="hover:text-[#F3E5B5] transition-colors">
                {UI_COPY.navBulk[lang]}
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-[#F3E5B5] transition-colors">
                {UI_COPY.navAbout[lang]}
              </a>
            </li>
          </ul>
        </div>

        {/* Agra Contact Details */}
        <div className="lg:col-span-4">
          <h3 className="font-display text-base font-bold text-[#F3E5B5]">
            {lang === 'en' ? 'Agra Centre & Support' : 'आगरा केंद्र एवं सहायता'}
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-[#FFFDF7]/85">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
              <span>
                {lang === 'en'
                  ? 'Bolte Granth Sadhna Sansthan, Agra, Uttar Pradesh, India'
                  : 'बोलते ग्रंथ साधना संस्थान, आगरा, उत्तर प्रदेश, भारत'}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
              <a
                href={`tel:+918630664530`}
                className="tabular-nums font-medium hover:text-[#F3E5B5] transition-colors"
              >
                {WHATSAPP_DISPLAY_NUMBER}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
              <span>
                {lang === 'en'
                  ? 'Monday – Sunday: 9:00 AM – 8:00 PM IST'
                  : 'सोमवार – रविवार: प्रातः 9:00 – सायं 8:00 बजे'}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#FFFDF7]/15">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center text-xs text-[#FFFDF7]/75 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {UI_COPY.brandName[lang]},{' '}
            {lang === 'en' ? 'Agra. All rights reserved.' : 'आगरा। सर्वाधिकार सुरक्षित।'}
          </p>
          <p>
            {lang === 'en'
              ? 'Pan-India Delivery · COD & UPI Available'
              : 'संपूर्ण भारत डिलीवरी · COD एवं UPI उपलब्ध'}
          </p>
        </div>
      </div>
    </footer>
  );
}
