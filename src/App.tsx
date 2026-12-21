import { useEffect, useRef, useState } from 'react';
import type { CartItem, CategoryId, Language, Product } from './types/store';
import {
  addItemToCart,
  calculateCartTotals,
  removeItemFromCart,
  updateCartQuantity,
} from './utils/whatsapp';
import { devotionalAudioEngine } from './utils/devotionalAudio';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CategoriesSection } from './components/CategoriesSection';
import { ProductsSection } from './components/ProductsSection';
import { TrustSections } from './components/TrustSections';
import { BulkOrderSection } from './components/BulkOrderSection';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const CART_STORAGE_KEY = 'bgss_cart_v1';
const LANG_STORAGE_KEY = 'bgss_lang_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialLang(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'hi' ? 'hi' : 'en';
  } catch {
    return 'en';
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(loadInitialLang);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Audio sample preview state
  const [activeAudioProduct, setActiveAudioProduct] = useState<Product | null>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage quota errors
    }
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
  }, [lang]);

  // Progress timer for simulated audio sample player
  useEffect(() => {
    if (isAudioPlaying && activeAudioProduct) {
      timerRef.current = window.setInterval(() => {
        setElapsedSec((prev) => {
          const next = prev + 1;
          if (next >= activeAudioProduct.audioSample.durationSec) {
            devotionalAudioEngine.stop();
            setIsAudioPlaying(false);
            return 0;
          }
          return next;
        });
      }, 1000);
    } else if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }

    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isAudioPlaying, activeAudioProduct]);

  useEffect(() => {
    return () => {
      devotionalAudioEngine.stop();
    };
  }, []);

  const handleToggleAudio = (product: Product) => {
    if (activeAudioProduct?.id === product.id && isAudioPlaying) {
      devotionalAudioEngine.stop();
      setIsAudioPlaying(false);
      return;
    }

    setActiveAudioProduct(product);
    if (activeAudioProduct?.id !== product.id) {
      setElapsedSec(0);
    }
    setIsAudioPlaying(true);
    devotionalAudioEngine.setMuted(isMuted);
    devotionalAudioEngine.start(product.audioSample);
  };

  const handleToggleMute = () => {
    setIsMuted((prev) => {
      const next = !prev;
      devotionalAudioEngine.setMuted(next);
      return next;
    });
  };

  const handleSeekAudio = (seconds: number) => {
    setElapsedSec(seconds);
  };

  const handleAddToCart = (product: Product) => {
    setCart((prev) => addItemToCart(prev, product));
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) => updateCartQuantity(prev, productId, delta));
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => removeItemFromCart(prev, productId));
  };

  const { totalItems } = calculateCartTotals(cart);

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-[#2C1A18]">
      <Header
        lang={lang}
        onToggleLanguage={setLang}
        cartCount={totalItems}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main>
        <HeroSection lang={lang} />
        <CategoriesSection
          lang={lang}
          onSelectCategory={setSelectedCategory}
        />
        <ProductsSection
          lang={lang}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onAddToCart={handleAddToCart}
          activeAudioProduct={activeAudioProduct}
          isAudioPlaying={isAudioPlaying}
          elapsedSec={elapsedSec}
          isMuted={isMuted}
          onToggleAudio={handleToggleAudio}
          onToggleMute={handleToggleMute}
          onSeekAudio={handleSeekAudio}
        />
        <TrustSections lang={lang} />
        <BulkOrderSection lang={lang} />
        <AboutSection lang={lang} />
      </main>

      <Footer lang={lang} />

      <CartDrawer
        lang={lang}
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
      />

      <FloatingWhatsApp lang={lang} />
    </div>
  );
}
