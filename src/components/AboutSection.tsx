import type { Language } from '../types/store';
import { UI_COPY } from '../data/content';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  lang: Language;
}

export function AboutSection({ lang }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 border-t border-[#ECE2CE] bg-[#F7F2E7]/70"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        <div className="lg:col-span-5">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#ECE2CE] bg-[#FFFDF7]">
            <ResilientImage
              src="/src/assets/images/product_gift_combo_1797674462185.jpg"
              alt={
                lang === 'en'
                  ? 'Devotional gift box crafted by Bolte Granth Sadhna Sansthan in Agra'
                  : 'आगरा में बोलते ग्रंथ साधना संस्थान द्वारा निर्मित आध्यात्मिक उपहार बॉक्स'
              }
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-sm font-semibold text-[#E65100]">
            {lang === 'en' ? 'Founded in Agra, Uttar Pradesh' : 'आगरा, उत्तर प्रदेश से समर्पित'}
          </p>
          <h2
            id="about-heading"
            className="font-display mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold text-[#6A1B1A] [text-wrap:balance]"
          >
            {UI_COPY.aboutHeading[lang]}
          </h2>

          <div className="mt-5 space-y-4 text-base leading-relaxed text-[#5F4A47] max-w-2xl">
            {lang === 'en' ? (
              <>
                <p>
                  Born from a humble wish to help elders and busy families keep the
                  tradition of daily scripture recitation alive,{' '}
                  <strong className="font-semibold text-[#2C1A18]">
                    Bolte Granth Sadhna Sansthan
                  </strong>{' '}
                  prepares authentic, plug-and-play spiritual audio devices from our
                  seva centre in Agra.
                </p>
                <p>
                  Many elders find smartphones, apps, and video ads distracting
                  during morning pooja. Every device we offer removes that barrier —
                  clean Devanagari spirit, warm speaker acoustics, large tactile
                  controls, and complete pre-loaded granths that play uninterrupted
                  at the press of a single button.
                </p>
                <p>
                  Whether it is an Akhand Ramayan player for your home mandir, a
                  35-in-1 Mantra Bell for dawn prayers, or thoughtful gift boxes for
                  Griha Pravesh and temple celebrations, each parcel is checked by
                  hand before leaving Agra.
                </p>
              </>
            ) : (
              <>
                <p>
                  बुजुर्गों और व्यस्त परिवारों के लिए दैनिक ग्रंथ पाठ की पावन परंपरा को
                  सरल बनाने के संकल्प से{' '}
                  <strong className="font-semibold text-[#2C1A18]">
                    बोलते ग्रंथ साधना संस्थान
                  </strong>{' '}
                  आगरा स्थित अपने केंद्र से प्रामाणिक प्लग-एंड-प्ले आध्यात्मिक ऑडियो
                  उपकरण उपलब्ध कराता है।
                </p>
                <p>
                  प्रातः पूजा के समय मोबाइल ऐप और विज्ञापन शांति भंग करते हैं। हमारे
                  सभी उपकरण बड़े आसान बटन, स्पष्ट ध्वनि और पूर्व-लोडेड संपूर्ण पाठों के
                  साथ आते हैं जिन्हें बिना इंटरनेट या फ़ोन के एक बटन से चलाया जा सकता है।
                </p>
                <p>
                  चाहे घर के मंदिर के लिए अखंड रामायण प्लेयर हो, प्रातः आरती हेतु 35-इन-1
                  मंत्र घंटी हो, या गृह प्रवेश व उत्सवों के लिए शुभ उपहार कॉम्बो — प्रत्येक
                  पार्सल आगरा से भेजने से पूर्व भली-भाँति जाँचा जाता है।
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
