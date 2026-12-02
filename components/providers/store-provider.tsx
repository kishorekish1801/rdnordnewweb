"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { dictionaries, type Dictionary, type Locale } from "@/lib/i18n";
import { formatPrice, type Currency } from "@/lib/catalog";
import { isPurchasable } from "@/lib/robotics";

type CartLine = { productId: string; quantity: number };

type StoreContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  price: (priceSek: number) => string;
  cart: CartLine[];
  cartCount: number;
  addToCart: (productId: string, quantity?: number) => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
};

const StoreContext = createContext<StoreContextValue | null>(null);

const PREFS_KEY = "rdnordfab-prefs";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("sv");
  const [currency, setCurrencyState] = useState<Currency>("SEK");
  const [preferencesLoaded, setPreferencesLoaded] = useState(false);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(PREFS_KEY) ?? "{}");
      if (saved.locale === "en" || saved.locale === "sv")
        setLocaleState(saved.locale);
      else if (window.location.pathname.startsWith("/shop"))
        setLocaleState("en");
      if (saved.currency === "SEK" || saved.currency === "EUR")
        setCurrencyState(saved.currency);
    } catch {}
    setPreferencesLoaded(true);
  }, []);

  useEffect(() => {
    if (!preferencesLoaded) return;
    document.documentElement.lang = locale;
    window.localStorage.setItem(
      PREFS_KEY,
      JSON.stringify({ locale, currency }),
    );
  }, [locale, currency, preferencesLoaded]);

  const addToCart = useCallback((productId: string, quantity = 1) => {
    if (!isPurchasable(productId)) return;
    setCart((lines) => {
      const existing = lines.find((l) => l.productId === productId);
      if (existing) {
        return lines.map((l) =>
          l.productId === productId
            ? { ...l, quantity: l.quantity + quantity }
            : l,
        );
      }
      return [...lines, { productId, quantity }];
    });
  }, []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((ids) =>
      ids.includes(productId)
        ? ids.filter((id) => id !== productId)
        : [...ids, productId],
    );
  }, []);

  const value = useMemo<StoreContextValue>(
    () => ({
      locale,
      setLocale: setLocaleState,
      t: dictionaries[locale],
      currency,
      setCurrency: setCurrencyState,
      price: (priceSek) => formatPrice(priceSek, currency),
      cart,
      cartCount: cart.reduce((sum, l) => sum + l.quantity, 0),
      addToCart,
      wishlist,
      toggleWishlist,
      isWishlisted: (id) => wishlist.includes(id),
    }),
    [locale, currency, cart, wishlist, addToCart, toggleWishlist],
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
