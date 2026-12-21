import { useEffect, useState } from 'react';
import {
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import type { CartItem, Language } from '../types/store';
import { UI_COPY } from '../data/content';
import {
  buildCartCheckoutWhatsAppUrl,
  calculateCartTotals,
  formatINR,
} from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';
import { DeluxeBellArtwork } from './DeluxeBellArtwork';

interface CartDrawerProps {
  lang: Language;
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
}

export function CartDrawer({
  lang,
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerCity, setCustomerCity] = useState('');
  const { totalItems, subtotal } = calculateCartTotals(items);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const checkoutUrl = buildCartCheckoutWhatsAppUrl(
    items,
    { fullName: customerName, city: customerCity },
    lang
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        aria-label={lang === 'en' ? 'Close cart' : 'कार्ट बंद करें'}
        className="fixed inset-0 bg-[#2C1A18]/50 backdrop-blur-[2px] cursor-pointer"
      />

      {/* Slide-out Panel */}
      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FFFDF7] border-l border-[#ECE2CE]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#ECE2CE] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#6A1B1A]" aria-hidden="true" />
            <h2
              id="cart-drawer-title"
              className="font-display text-xl font-bold text-[#6A1B1A]"
            >
              {UI_COPY.cartTitle[lang]}{' '}
              <span className="tabular-nums font-sans text-sm font-medium text-[#5F4A47]">
                ({totalItems})
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'en' ? 'Close cart drawer' : 'कार्ट बंद करें'}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#ECE2CE] text-[#6A1B1A] hover:bg-[#F7F2E7] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Content */}
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#ECE2CE] bg-[#F7F2E7] text-[#6A1B1A]">
              <ShoppingBag className="h-7 w-7" aria-hidden="true" />
            </div>
            <p className="mt-4 max-w-xs text-base leading-relaxed text-[#5F4A47]">
              {UI_COPY.cartEmpty[lang]}
            </p>
            <a
              href="#products"
              onClick={onClose}
              className="mt-6 inline-flex min-h-[46px] items-center justify-center rounded-lg bg-[#6A1B1A] px-6 text-sm font-semibold text-[#FFFDF7] hover:bg-[#4E1211] transition-colors"
            >
              {UI_COPY.cartContinue[lang]}
            </a>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4 divide-y divide-[#ECE2CE]">
              {items.map((item) => (
                <div key={item.productId} className="flex gap-4 py-4 first:pt-0">
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg border border-[#ECE2CE] bg-[#F7F2E7]">
                    {item.imageUrl ? (
                      <ResilientImage
                        src={item.imageUrl}
                        alt={item.name[lang]}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <DeluxeBellArtwork title={item.name[lang]} />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-sm sm:text-base font-bold leading-snug text-[#6A1B1A]">
                        {item.name[lang]}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.productId)}
                        aria-label={`${
                          lang === 'en' ? 'Remove' : 'हटाएं'
                        } ${item.name[lang]}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#5F4A47] hover:bg-[#F7F2E7] hover:text-[#6A1B1A] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="mt-1 tabular-nums text-sm font-semibold text-[#2C1A18]">
                      {formatINR(item.price)}
                    </p>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center rounded-lg border border-[#ECE2CE] bg-[#F7F2E7]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.productId, -1)}
                          aria-label={`${
                            lang === 'en' ? 'Decrease quantity of' : 'मात्रा घटाएं'
                          } ${item.name[lang]}`}
                          className="flex h-9 w-9 items-center justify-center text-[#6A1B1A] hover:bg-[#ECE2CE]/60 rounded-l-lg cursor-pointer"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span
                          data-testid={`qty-${item.productId}`}
                          className="tabular-nums w-9 text-center text-sm font-semibold text-[#2C1A18]"
                        >
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.productId, 1)}
                          aria-label={`${
                            lang === 'en' ? 'Increase quantity of' : 'मात्रा बढ़ाएं'
                          } ${item.name[lang]}`}
                          className="flex h-9 w-9 items-center justify-center text-[#6A1B1A] hover:bg-[#ECE2CE]/60 rounded-r-lg cursor-pointer"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>

                      <span className="tabular-nums text-sm font-bold text-[#6A1B1A]">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Optional Name / City for smoother WhatsApp ordering */}
              <div className="pt-5">
                <p className="text-xs font-medium text-[#5F4A47]">
                  {UI_COPY.cartOptionalDetails[lang]}
                </p>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cart-customer-name"
                      className="sr-only"
                    >
                      {UI_COPY.formName[lang]}
                    </label>
                    <input
                      id="cart-customer-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={UI_COPY.formName[lang]}
                      className="min-h-[42px] w-full rounded-lg border border-[#ECE2CE] bg-[#FFFDF7] px-3 text-sm text-[#2C1A18] placeholder:text-[#5F4A47]/70"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cart-customer-city"
                      className="sr-only"
                    >
                      {UI_COPY.formCity[lang]}
                    </label>
                    <input
                      id="cart-customer-city"
                      type="text"
                      value={customerCity}
                      onChange={(e) => setCustomerCity(e.target.value)}
                      placeholder={UI_COPY.formCity[lang]}
                      className="min-h-[42px] w-full rounded-lg border border-[#ECE2CE] bg-[#FFFDF7] px-3 text-sm text-[#2C1A18] placeholder:text-[#5F4A47]/70"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Summary & Checkout CTA */}
            <div className="border-t border-[#ECE2CE] bg-[#F7F2E7] px-5 py-5">
              <div className="flex items-center justify-between text-sm text-[#5F4A47]">
                <span>{UI_COPY.cartShipping[lang]}</span>
                <span className="font-semibold text-[#6A1B1A]">
                  {UI_COPY.cartFree[lang]}
                </span>
              </div>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-base font-semibold text-[#2C1A18]">
                  {UI_COPY.cartSubtotal[lang]}
                </span>
                <span
                  data-testid="cart-subtotal"
                  className="tabular-nums font-display text-2xl font-bold text-[#6A1B1A]"
                >
                  {formatINR(subtotal)}
                </span>
              </div>

              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-[#E65100] px-5 text-base font-semibold text-[#FFFDF7] hover:bg-[#C24100] transition-colors"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>{UI_COPY.cartCheckoutBtn[lang]}</span>
              </a>

              <p className="mt-2.5 text-center text-xs text-[#5F4A47]">
                {lang === 'en'
                  ? 'COD & UPI / PhonePe / GPay confirmed on WhatsApp'
                  : 'व्हाट्सएप पर COD व UPI / PhonePe / GPay की पुष्टि करें'}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
