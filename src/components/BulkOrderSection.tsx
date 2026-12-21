import { useState, type FormEvent } from 'react';
import { CheckCircle2, ExternalLink, MessageCircle } from 'lucide-react';
import type { BulkEnquiryForm, Language } from '../types/store';
import { BULK_PRODUCT_OPTIONS, UI_COPY } from '../data/content';
import {
  buildBulkEnquiryMessage,
  buildBulkEnquiryWhatsAppUrl,
  validateBulkEnquiry,
} from '../utils/whatsapp';

interface BulkOrderSectionProps {
  lang: Language;
}

export function BulkOrderSection({ lang }: BulkOrderSectionProps) {
  const [form, setForm] = useState<BulkEnquiryForm>({
    name: '',
    city: '',
    productInterest: 'gift-combo',
    quantity: '25',
    occasion: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedPreview, setSubmittedPreview] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateBulkEnquiry(form, lang);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmittedUrl(null);
      setSubmittedPreview(null);
      return;
    }

    const optionLabel =
      BULK_PRODUCT_OPTIONS.find((opt) => opt.value === form.productInterest)?.label[
        lang
      ] ?? form.productInterest;

    const url = buildBulkEnquiryWhatsAppUrl(form, optionLabel, lang);
    const preview = buildBulkEnquiryMessage(form, optionLabel, lang);

    setSubmittedUrl(url);
    setSubmittedPreview(preview);
  };

  return (
    <section
      id="bulk-orders"
      aria-labelledby="bulk-heading"
      className="scroll-mt-16 border-t border-[#ECE2CE] bg-[#FFFDF7]"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Left Guidance Column */}
        <div className="lg:col-span-5">
          <h2
            id="bulk-heading"
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#6A1B1A] [text-wrap:balance]"
          >
            {UI_COPY.bulkHeading[lang]}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5F4A47]">
            {UI_COPY.bulkSubheading[lang]}
          </p>

          <dl className="mt-8 space-y-4 border-t border-[#ECE2CE] pt-6">
            <div>
              <dt className="text-sm font-bold text-[#6A1B1A]">
                {lang === 'en'
                  ? 'Ideal for Auspicious Occasions'
                  : 'शुभ अवसरों के लिए उपयुक्त'}
              </dt>
              <dd className="mt-1 text-sm text-[#5F4A47]">
                {lang === 'en'
                  ? 'Griha Pravesh · Wedding Return Gifts · Bhagwat Saptah · Temple Pratishtha · Diwali & Navratri'
                  : 'गृह प्रवेश · विवाह उपहार · भागवत सप्ताह · मंदिर प्राण-प्रतिष्ठा · दीपावली व नवरात्रि'}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-bold text-[#6A1B1A]">
                {lang === 'en' ? 'Minimum Bulk Quantity' : 'न्यूनतम थोक मात्रा'}
              </dt>
              <dd className="mt-1 text-sm text-[#5F4A47]">
                {lang === 'en'
                  ? 'Special institutional & family gifting rates start from 10 units onwards.'
                  : '10 या अधिक उपकरणों पर विशेष थोक एवं उपहार मूल्य लागू।'}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-bold text-[#6A1B1A]">
                {lang === 'en' ? 'Direct Agra Dispatch' : 'आगरा से सीधा डिस्पैच'}
              </dt>
              <dd className="mt-1 text-sm text-[#5F4A47]">
                {lang === 'en'
                  ? 'Custom greeting cards inside gift boxes available on request for 25+ units.'
                  : '25+ इकाइयों पर अनुरोध अनुसार उपहार बॉक्स के भीतर शुभकामना कार्ड की सुविधा।'}
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-[#ECE2CE] bg-[#F7F2E7] p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="bulk-name"
                  className="block text-sm font-semibold text-[#6A1B1A]"
                >
                  {UI_COPY.formName[lang]} *
                </label>
                <input
                  id="bulk-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                  }}
                  placeholder={lang === 'en' ? 'e.g. Rameshwar Gupta' : 'उदा. रामेश्वर गुप्ता'}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'bulk-name-err' : undefined}
                  className="mt-1.5 min-h-[46px] w-full rounded-lg border border-[#ECE2CE] bg-[#FFFDF7] px-3.5 text-base text-[#2C1A18] placeholder:text-[#5F4A47]/65"
                />
                {errors.name && (
                  <p id="bulk-name-err" className="mt-1.5 text-xs font-medium text-[#C24100]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="bulk-city"
                  className="block text-sm font-semibold text-[#6A1B1A]"
                >
                  {UI_COPY.formCity[lang]} *
                </label>
                <input
                  id="bulk-city"
                  type="text"
                  value={form.city}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, city: e.target.value }));
                    if (errors.city) setErrors((prev) => ({ ...prev, city: '' }));
                  }}
                  placeholder={lang === 'en' ? 'e.g. Agra / Jaipur' : 'उदा. आगरा / जयपुर'}
                  aria-invalid={Boolean(errors.city)}
                  aria-describedby={errors.city ? 'bulk-city-err' : undefined}
                  className="mt-1.5 min-h-[46px] w-full rounded-lg border border-[#ECE2CE] bg-[#FFFDF7] px-3.5 text-base text-[#2C1A18] placeholder:text-[#5F4A47]/65"
                />
                {errors.city && (
                  <p id="bulk-city-err" className="mt-1.5 text-xs font-medium text-[#C24100]">
                    {errors.city}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="bulk-product"
                  className="block text-sm font-semibold text-[#6A1B1A]"
                >
                  {UI_COPY.formProduct[lang]} *
                </label>
                <select
                  id="bulk-product"
                  value={form.productInterest}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, productInterest: e.target.value }));
                    if (errors.productInterest)
                      setErrors((prev) => ({ ...prev, productInterest: '' }));
                  }}
                  aria-invalid={Boolean(errors.productInterest)}
                  className="mt-1.5 min-h-[46px] w-full rounded-lg border border-[#ECE2CE] bg-[#FFFDF7] px-3.5 text-base text-[#2C1A18]"
                >
                  {BULK_PRODUCT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label[lang]}
                    </option>
                  ))}
                </select>
                {errors.productInterest && (
                  <p className="mt-1.5 text-xs font-medium text-[#C24100]">
                    {errors.productInterest}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="bulk-quantity"
                  className="block text-sm font-semibold text-[#6A1B1A]"
                >
                  {UI_COPY.formQuantity[lang]} *
                </label>
                <input
                  id="bulk-quantity"
                  type="number"
                  min={1}
                  inputMode="numeric"
                  value={form.quantity}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, quantity: e.target.value }));
                    if (errors.quantity) setErrors((prev) => ({ ...prev, quantity: '' }));
                  }}
                  aria-invalid={Boolean(errors.quantity)}
                  aria-describedby={errors.quantity ? 'bulk-qty-err' : undefined}
                  className="mt-1.5 min-h-[46px] w-full rounded-lg border border-[#ECE2CE] bg-[#FFFDF7] px-3.5 text-base text-[#2C1A18] tabular-nums"
                />
                {errors.quantity && (
                  <p id="bulk-qty-err" className="mt-1.5 text-xs font-medium text-[#C24100]">
                    {errors.quantity}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="bulk-occasion"
                className="block text-sm font-semibold text-[#6A1B1A]"
              >
                {UI_COPY.formOccasion[lang]}
              </label>
              <input
                id="bulk-occasion"
                type="text"
                value={form.occasion}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, occasion: e.target.value }))
                }
                placeholder={
                  lang === 'en'
                    ? 'e.g. Griha Pravesh, Wedding, Satsang, Temple Festival'
                    : 'उदा. गृह प्रवेश, विवाह, सत्संग, मंदिर उत्सव'
                }
                className="mt-1.5 min-h-[46px] w-full rounded-lg border border-[#ECE2CE] bg-[#FFFDF7] px-3.5 text-base text-[#2C1A18] placeholder:text-[#5F4A47]/65"
              />
            </div>

            <button
              type="submit"
              className="mt-6 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-[#E65100] px-6 text-base font-semibold text-[#FFFDF7] hover:bg-[#C24100] transition-colors cursor-pointer"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>{UI_COPY.formSubmitBulk[lang]}</span>
            </button>

            {submittedUrl && submittedPreview && (
              <div
                role="status"
                data-testid="bulk-success-box"
                className="mt-6 rounded-xl border border-[#D4AF37] bg-[#FFFDF7] p-5"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#6A1B1A]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-[#6A1B1A]">
                      {lang === 'en'
                        ? 'Your WhatsApp enquiry message is ready'
                        : 'आपका व्हाट्सएप पूछताछ संदेश तैयार है'}
                    </p>
                    <pre className="mt-2 whitespace-pre-wrap rounded-lg bg-[#F7F2E7] p-3 font-sans text-xs leading-relaxed text-[#2C1A18]">
                      {submittedPreview}
                    </pre>
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#6A1B1A] px-5 text-sm font-semibold text-[#FFFDF7] hover:bg-[#4E1211] transition-colors"
                    >
                      <span>
                        {lang === 'en'
                          ? 'Open in WhatsApp Now'
                          : 'अभी व्हाट्सएप में खोलें'}
                      </span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
