import { ArrowRight } from 'lucide-react';
import type { CategoryId, Language } from '../types/store';
import { CATEGORIES, UI_COPY } from '../data/content';
import { ResilientImage } from './ResilientImage';

interface CategoriesSectionProps {
  lang: Language;
  onSelectCategory: (category: CategoryId) => void;
}

export function CategoriesSection({
  lang,
  onSelectCategory,
}: CategoriesSectionProps) {
  const handleCategoryClick = (categoryId: Exclude<CategoryId, 'all'>) => {
    onSelectCategory(categoryId);
    const el = document.getElementById('products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      aria-labelledby="categories-heading"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2
            id="categories-heading"
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#6A1B1A] [text-wrap:balance]"
          >
            {UI_COPY.categoriesHeading[lang]}
          </h2>
          <p className="mt-2 max-w-2xl text-base text-[#5F4A47]">
            {UI_COPY.categoriesSubheading[lang]}
          </p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => handleCategoryClick(category.id)}
            className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#ECE2CE] bg-[#FFFDF7] text-left transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37] cursor-pointer"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#F7F2E7]">
              <ResilientImage
                src={category.imageUrl}
                alt={category.imageAlt}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-1 flex-col p-5">
              <p className="text-xs font-medium text-[#E65100]">
                {category.itemCountLabel[lang]}
              </p>
              <h3 className="font-display mt-1.5 text-lg font-bold leading-snug text-[#6A1B1A]">
                {category.name[lang]}
              </h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[#5F4A47]">
                {category.subtitle[lang]}
              </p>

              <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#6A1B1A] group-hover:text-[#E65100] transition-colors">
                <span>{UI_COPY.viewCollection[lang]}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
