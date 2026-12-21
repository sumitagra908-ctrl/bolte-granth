import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addItemToCart,
  buildBulkEnquiryWhatsAppUrl,
  buildCartCheckoutWhatsAppUrl,
  buildGeneralWhatsAppUrl,
  buildProductOrderWhatsAppUrl,
  calculateCartTotals,
  formatINR,
  formatTimeMMSS,
  removeItemFromCart,
  updateCartQuantity,
  validateBulkEnquiry,
  WHATSAPP_NUMBER,
} from './whatsapp';
import type { Product } from '../types/store';

const sampleRamayan: Product = {
  id: 'ramayan-1',
  category: 'ramayan',
  name: { en: 'Akhand Ramayan Player', hi: 'अखंड रामायण प्लेयर' },
  shortDesc: { en: 'Full recitation', hi: 'संपूर्ण पाठ' },
  price: 1899,
  mrp: 2499,
  rating: 4.9,
  reviewCount: 142,
  features: { en: ['Plug & Play'], hi: ['प्लग-एंड-प्ले'] },
  imageAlt: 'Ramayan player',
  audioSample: {
    title: { en: 'Sample', hi: 'नमूना' },
    durationSec: 45,
    baseFreqHz: 261.6,
    scaleOffsets: [0, 4, 7],
    bellIntervalMs: 3000,
  },
};

const sampleBell: Product = {
  ...sampleRamayan,
  id: 'bell-1',
  category: 'mantra-bell',
  name: { en: '35-in-1 Mantra Bell', hi: '35-इन-1 मंत्र घंटी' },
  price: 699,
  mrp: 999,
};

test('formatINR formats Indian currency grouping cleanly', () => {
  assert.equal(formatINR(699), '₹699');
  assert.equal(formatINR(1899), '₹1,899');
  assert.equal(formatINR(125000), '₹1,25,000');
});

test('formatTimeMMSS pads seconds correctly', () => {
  assert.equal(formatTimeMMSS(0), '0:00');
  assert.equal(formatTimeMMSS(9), '0:09');
  assert.equal(formatTimeMMSS(65), '1:05');
});

test('cart add, quantity update, remove, and totals behave accurately', () => {
  let cart = addItemToCart([], sampleRamayan);
  cart = addItemToCart(cart, sampleBell);
  cart = addItemToCart(cart, sampleRamayan);
  assert.equal(cart.length, 2);
  assert.equal(cart[0].quantity, 2);
  assert.equal(cart[1].quantity, 1);

  let totals = calculateCartTotals(cart);
  assert.equal(totals.totalItems, 3);
  assert.equal(totals.subtotal, 1899 * 2 + 699);

  cart = updateCartQuantity(cart, 'bell-1', -1);
  assert.equal(cart.length, 1);

  cart = removeItemFromCart(cart, 'ramayan-1');
  totals = calculateCartTotals(cart);
  assert.equal(totals.totalItems, 0);
  assert.equal(totals.subtotal, 0);
});

test('WhatsApp URLs use correct number and encoded details', () => {
  const general = buildGeneralWhatsAppUrl('en');
  assert.ok(general.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`));

  const productUrl = buildProductOrderWhatsAppUrl(sampleRamayan, 'en');
  const decodedProduct = decodeURIComponent(productUrl.split('text=')[1]);
  assert.ok(decodedProduct.includes('Akhand Ramayan Player'));
  assert.ok(decodedProduct.includes('₹1,899'));

  const cart = addItemToCart(addItemToCart([], sampleRamayan), sampleBell);
  const cartUrl = buildCartCheckoutWhatsAppUrl(
    cart,
    { fullName: 'Ramesh Sharma', city: 'Jaipur' },
    'en'
  );
  const decodedCart = decodeURIComponent(cartUrl.split('text=')[1]);
  assert.ok(decodedCart.includes('Akhand Ramayan Player × 1'));
  assert.ok(decodedCart.includes('35-in-1 Mantra Bell × 1'));
  assert.ok(decodedCart.includes('₹2,598'));
  assert.ok(decodedCart.includes('Ramesh Sharma'));
});

test('validateBulkEnquiry catches missing and invalid fields', () => {
  const emptyErrors = validateBulkEnquiry(
    { name: '', city: '  ', productInterest: '', quantity: '0', occasion: '' },
    'en'
  );
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.city);
  assert.ok(emptyErrors.productInterest);
  assert.ok(emptyErrors.quantity);

  const valid = {
    name: 'Pt. Suresh Tiwari',
    city: 'Agra',
    productInterest: 'gift-combo',
    quantity: '25',
    occasion: 'Griha Pravesh',
  };
  assert.deepEqual(validateBulkEnquiry(valid, 'en'), {});

  const url = buildBulkEnquiryWhatsAppUrl(valid, 'Bhakti Gift Combos', 'en');
  const decoded = decodeURIComponent(url.split('text=')[1]);
  assert.ok(decoded.includes('Pt. Suresh Tiwari'));
  assert.ok(decoded.includes('25 units'));
  assert.ok(decoded.includes('Bhakti Gift Combos'));
  assert.ok(decoded.includes('Griha Pravesh'));
});
