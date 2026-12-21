import { MessageCircle } from 'lucide-react';
import type { Language } from '../types/store';
import { UI_COPY } from '../data/content';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

interface FloatingWhatsAppProps {
  lang: Language;
}

export function FloatingWhatsApp({ lang }: FloatingWhatsAppProps) {
  return (
    <a
      href={buildGeneralWhatsAppUrl(lang)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${UI_COPY.whatsappChatLabel[lang]} (+91 86306 64530)`}
      className="fixed bottom-5 right-5 z-40 inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-[#1F7A3F] px-4 sm:px-5 text-sm font-semibold text-[#FFFDF7] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#186333]"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">{UI_COPY.whatsappChatLabel[lang]}</span>
    </a>
  );
}
