import type {
  BulkEnquiryForm,
  CartItem,
  CustomerCheckoutInfo,
  Language,
  Product,
} from '../types/store';

export const WHATSAPP_NUMBER = '918630664530';
export const WHATSAPP_DISPLAY_NUMBER = '+91 86306 64530';

export function formatINR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `₹${safe.toLocaleString('en-IN')}`;
}

export function formatTimeMMSS(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function addItemToCart(items: CartItem[], product: Product): CartItem[] {
  const existing = items.find((item) => item.productId === product.id);
  if (existing) {
    return items.map((item) =>
      item.productId === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
  }
  return [
    ...items,
    {
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      imageUrl: product.imageUrl,
      customArtwork: product.customArtwork,
    },
  ];
}

export function updateCartQuantity(
  items: CartItem[],
  productId: string,
  delta: number
): CartItem[] {
  return items
    .map((item) =>
      item.productId === productId
        ? { ...item, quantity: item.quantity + delta }
        : item
    )
    .filter((item) => item.quantity > 0);
}

export function removeItemFromCart(items: CartItem[], productId: string): CartItem[] {
  return items.filter((item) => item.productId !== productId);
}

export function calculateCartTotals(items: CartItem[]): {
  totalItems: number;
  subtotal: number;
} {
  return items.reduce(
    (acc, item) => ({
      totalItems: acc.totalItems + item.quantity,
      subtotal: acc.subtotal + item.price * item.quantity,
    }),
    { totalItems: 0, subtotal: 0 }
  );
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(lang: Language): string {
  const message =
    lang === 'hi'
      ? 'नमस्ते! मुझे बोलते ग्रंथ साधना संस्थान (आगरा) के आध्यात्मिक ऑडियो उपकरणों के बारे में जानकारी चाहिए।'
      : 'Namaste! I would like to know more about the spiritual audio devices from Bolte Granth Sadhna Sansthan (Agra).';
  return buildWhatsAppUrl(message);
}

export function buildProductOrderWhatsAppUrl(
  product: Pick<Product, 'name' | 'price'>,
  lang: Language
): string {
  const productName = product.name[lang];
  const formattedPrice = formatINR(product.price);
  const message =
    lang === 'hi'
      ? `नमस्ते! मैं निम्नलिखित उत्पाद ऑर्डर करना चाहता/चाहती हूँ:\n\n• उत्पाद: ${productName}\n• मूल्य: ${formattedPrice}\n\nकृपया कैश ऑन डिलीवरी (COD) और डिलीवरी समय की जानकारी दें।`
      : `Namaste! I would like to order the following devotional audio device from Bolte Granth Sadhna Sansthan:\n\n• Product: ${productName}\n• Price: ${formattedPrice}\n\nPlease share availability, Cash on Delivery (COD) details, and estimated delivery time.`;
  return buildWhatsAppUrl(message);
}

export function buildCartCheckoutMessage(
  items: CartItem[],
  customer: Partial<CustomerCheckoutInfo>,
  lang: Language
): string {
  const { totalItems, subtotal } = calculateCartTotals(items);
  const lines = items.map((item, idx) => {
    const lineTotal = item.price * item.quantity;
    return `${idx + 1}. ${item.name[lang]} × ${item.quantity} = ${formatINR(lineTotal)}`;
  });

  const name = customer.fullName?.trim();
  const city = customer.city?.trim();
  const address = customer.address?.trim();

  const header =
    lang === 'hi'
      ? `नमस्ते! मैं बोलते ग्रंथ साधना संस्थान से निम्न ऑर्डर पूरा करना चाहता/चाहती हूँ:`
      : `Namaste! I would like to complete my order from Bolte Granth Sadhna Sansthan:`;

  const summary =
    lang === 'hi'
      ? `कुल आइटम: ${totalItems}\nकुल राशि: ${formatINR(subtotal)} (निःशुल्क अखिल भारतीय डिलीवरी)`
      : `Total Items: ${totalItems}\nOrder Total: ${formatINR(subtotal)} (Free Pan-India Delivery)`;

  const customerLines: string[] = [];
  if (name) customerLines.push(lang === 'hi' ? `नाम: ${name}` : `Name: ${name}`);
  if (city) customerLines.push(lang === 'hi' ? `शहर: ${city}` : `City: ${city}`);
  if (address) customerLines.push(lang === 'hi' ? `पता: ${address}` : `Address: ${address}`);

  const closing =
    lang === 'hi'
      ? `कृपया COD / UPI भुगतान और डिस्पैच की पुष्टि करें।`
      : `Please confirm order availability along with COD / UPI payment details.`;

  return [
    header,
    '',
    lines.join('\n'),
    '',
    summary,
    ...(customerLines.length > 0 ? ['', customerLines.join('\n')] : []),
    '',
    closing,
  ].join('\n');
}

export function buildCartCheckoutWhatsAppUrl(
  items: CartItem[],
  customer: Partial<CustomerCheckoutInfo>,
  lang: Language
): string {
  return buildWhatsAppUrl(buildCartCheckoutMessage(items, customer, lang));
}

export function validateBulkEnquiry(
  form: BulkEnquiryForm,
  lang: Language
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!form.name.trim()) {
    errors.name =
      lang === 'hi' ? 'कृपया अपना पूरा नाम दर्ज करें।' : 'Please enter your full name.';
  }

  if (!form.city.trim()) {
    errors.city =
      lang === 'hi' ? 'कृपया अपना शहर दर्ज करें।' : 'Please enter your city.';
  }

  if (!form.productInterest.trim()) {
    errors.productInterest =
      lang === 'hi' ? 'कृपया एक उत्पाद श्रेणी चुनें।' : 'Please select a product interest.';
  }

  const qtyNum = Number(form.quantity.trim());
  if (!form.quantity.trim() || !Number.isInteger(qtyNum) || qtyNum < 1) {
    errors.quantity =
      lang === 'hi'
        ? 'कृपया सही मात्रा दर्ज करें (कम से कम 1)।'
        : 'Please enter a valid quantity (at least 1).';
  }

  return errors;
}

export function buildBulkEnquiryMessage(
  form: BulkEnquiryForm,
  productLabel: string,
  lang: Language
): string {
  const occasionLine = form.occasion.trim()
    ? lang === 'hi'
      ? `\n• अवसर: ${form.occasion.trim()}`
      : `\n• Occasion: ${form.occasion.trim()}`
    : '';

  if (lang === 'hi') {
    return `नमस्ते! मुझे थोक / मंदिर ऑर्डर के लिए जानकारी चाहिए:\n\n• नाम: ${form.name.trim()}\n• शहर: ${form.city.trim()}\n• उत्पाद: ${productLabel}\n• मात्रा: ${form.quantity.trim()} पीस${occasionLine}\n\nकृपया थोक मूल्य और डिलीवरी विवरण साझा करें।`;
  }

  return `Namaste! I would like to enquire about a Bulk / Temple Order:\n\n• Name: ${form.name.trim()}\n• City: ${form.city.trim()}\n• Product Interest: ${productLabel}\n• Quantity: ${form.quantity.trim()} units${occasionLine}\n\nPlease share bulk pricing, custom gifting options, and dispatch timelines.`;
}

export function buildBulkEnquiryWhatsAppUrl(
  form: BulkEnquiryForm,
  productLabel: string,
  lang: Language
): string {
  return buildWhatsAppUrl(buildBulkEnquiryMessage(form, productLabel, lang));
}
