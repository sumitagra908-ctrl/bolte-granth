import { useState } from 'react';
import {
  Check,
  MessageCircle,
  Pause,
  Play,
  ShoppingBag,
  Star,
} from 'lucide-react';
import type { CategoryId, Language, Product } from '../types/store';
import { CATEGORIES, PRODUCTS, UI_COPY } from '../data/content';
import { buildProductOrderWhatsAppUrl, formatINR } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';
import { DeluxeBellArtwork } from './DeluxeBellArtwork';
import { AudioPlayerBar } from './AudioPlayerBar';

interface ProductsSectionProps {
  lang: Language;
  selectedCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  onAddToCart: (product: Product) => void;
  activeAudioProduct: Product | null;
  isAudioPlaying: boolean;
  elapsedSec: number;
  isMuted: boolean;
  onToggleAudio: (product: Product) => void;
  onToggleMute: () => void;
  onSeekAudio: (sec: number) => void;
}

export function ProductsSection({
  lang,
  selectedCategory,
  onSelectCategory,
  onAddToCart,
  activeAudioProduct,
  isAudioPlaying,
  elapsedSec,
  isMuted,
  onToggleAudio,
  onToggleMute,
  onSeekAudio,
}: ProductsSectionProps) {
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const visibleProducts =
    selectedCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  const handleAddClick = (product: Product) => {
    onAddToCart(product);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1400);
  };

  const filterTabs: Array<{ id: CategoryId; label: string }> = [
    { id: 'all', label: UI_COPY.filterAll[lang] },
    ...CATEGORIES.map((c) => ({ id: c.id as CategoryId, label: c.name[lang] })),
  ];

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="scroll-mt-16 border-t border-[#ECE2CE] bg-[#FFFDF7]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              id="products-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#6A1B1A] [text-wrap:balance]"
            >
              {UI_COPY.productsHeading[lang]}
            </h2>
            <p className="mt-2 max-w-2xl text-base text-[#5F4A47]">
              {UI_COPY.productsSubheading[lang]}
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={lang === 'en' ? 'Filter products by category' : 'श्रेणी अनुसार उत्पाद चुनें'}
          className="mt-6 mb-8 flex gap-2 overflow-x-auto pb-2"
        >
          {filterTabs.map((tab) => {
            const active = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(tab.id)}
                className={`min-h-[42px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#6A1B1A] text-[#FFFDF7]'
                    : 'border border-[#ECE2CE] bg-[#F7F2E7] text-[#5F4A47] hover:border-[#D4AF37] hover:text-[#6A1B1A]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Clean Simulated Audio Sample Player Bar */}
        <AudioPlayerBar
          lang={lang}
          activeProduct={activeAudioProduct}
          isPlaying={isAudioPlaying}
          elapsedSec={elapsedSec}
          isMuted={isMuted}
          onTogglePlay={onToggleAudio}
          onToggleMute={onToggleMute}
          onSeek={onSeekAudio}
          defaultProduct={PRODUCTS[0]}
        />

        {/* Products Grid */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product) => {
            const isThisPlaying =
              activeAudioProduct?.id === product.id && isAudioPlaying;
            const isJustAdded = recentlyAddedId === product.id;
            const categoryLabel =
              CATEGORIES.find((c) => c.id === product.category)?.name[lang] ?? '';

            return (
              <article
                key={product.id}
                className="flex h-full flex-col overflow-hidden rounded-xl border border-[#ECE2CE] bg-[#FFFDF7] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37]"
              >
                {/* Product Media */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F2E7]">
                  {product.imageUrl ? (
                    <ResilientImage
                      src={product.imageUrl}
                      alt={product.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <DeluxeBellArtwork title={product.name[lang]} />
                  )}
                  {product.tag && (
                    <span className="absolute left-3 top-3 rounded bg-[#6A1B1A]/92 px-2.5 py-1 text-xs font-medium text-[#FFFDF7]">
                      {product.tag[lang]}
                    </span>
                  )}
                </div>

                {/* Product Body */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  {/* Unboxed quiet metadata line */}
                  <div className="flex items-center justify-between gap-2 text-xs text-[#5F4A47]">
                    <span className="truncate font-medium">{categoryLabel}</span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#2C1A18] tabular-nums">
                      <Star
                        className="h-3.5 w-3.5 fill-[#D4AF37] text-[#D4AF37]"
                        aria-hidden="true"
                      />
                      {product.rating.toFixed(1)}
                      <span className="font-normal text-[#5F4A47]">
                        ({product.reviewCount})
                      </span>
                    </span>
                  </div>

                  <h3 className="font-display mt-2 text-xl font-bold leading-snug text-[#6A1B1A]">
                    {product.name[lang]}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#5F4A47]">
                    {product.shortDesc[lang]}
                  </p>

                  {/* Key features as clean unboxed typographic line */}
                  <p className="mt-3 text-xs font-medium text-[#6A1B1A]/85">
                    {product.features[lang].join('  ·  ')}
                  </p>

                  {/* Aligned bottom price + controls */}
                  <div className="mt-auto pt-5">
                    <div className="flex items-baseline gap-2.5 border-t border-[#ECE2CE] pt-4">
                      <span className="tabular-nums text-2xl font-bold text-[#6A1B1A]">
                        {formatINR(product.price)}
                      </span>
                      <span className="tabular-nums text-sm text-[#5F4A47] line-through">
                        {formatINR(product.mrp)}
                      </span>
                      <span className="ml-auto text-xs font-medium text-[#E65100]">
                        {lang === 'en' ? 'Free Delivery · COD' : 'निःशुल्क डिलीवरी · COD'}
                      </span>
                    </div>

                    {/* Listen to Audio Sample Button */}
                    <button
                      type="button"
                      onClick={() => onToggleAudio(product)}
                      className={`mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border px-4 text-sm font-semibold transition-colors cursor-pointer ${
                        isThisPlaying
                          ? 'border-[#E65100] bg-[#E65100]/10 text-[#C24100]'
                          : 'border-[#D4AF37] bg-[#F7F2E7] text-[#6A1B1A] hover:bg-[#F3E5B5]/60'
                      }`}
                    >
                      {isThisPlaying ? (
                        <Pause className="h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      <span className="truncate">
                        {isThisPlaying
                          ? UI_COPY.pauseSample[lang]
                          : UI_COPY.listenSample[lang]}
                      </span>
                    </button>

                    {/* Add to Cart + Direct WhatsApp Order */}
                    <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => handleAddClick(product)}
                        className={`flex min-h-[46px] items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                          isJustAdded
                            ? 'bg-[#2C1A18] text-[#FFFDF7]'
                            : 'bg-[#6A1B1A] text-[#FFFDF7] hover:bg-[#4E1211]'
                        }`}
                      >
                        {isJustAdded ? (
                          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                        ) : (
                          <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                        )}
                        <span>
                          {isJustAdded
                            ? UI_COPY.addedFeedback[lang]
                            : UI_COPY.addToCart[lang]}
                        </span>
                      </button>

                      <a
                        href={buildProductOrderWhatsAppUrl(product, lang)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-[46px] items-center justify-center gap-1.5 rounded-lg bg-[#E65100] px-3 text-sm font-semibold text-[#FFFDF7] hover:bg-[#C24100] transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{UI_COPY.orderWhatsApp[lang]}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
