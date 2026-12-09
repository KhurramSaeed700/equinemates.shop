"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useUser } from "@clerk/nextjs";

import { useToast } from "@/lib/use-toast";
import { CartItem, Product } from "@/lib/types";

const CART_STORAGE_KEY = "eqm_cart_items";

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotalPkr: number;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productSlug: string) => void;
  setQuantity: (productSlug: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const toast = useToast();
  const { user, isSignedIn, isLoaded } = useUser();
  const userId = user?.id;

  // always start empty; we'll hydrate once we know the auth state
  const [items, setItems] = useState<CartItem[]>([]);
  const pendingActions = useRef<Array<{
    type: "add" | "remove";
    slug: string;
  }>>([]);
  const previousItems = useRef<CartItem[]>([]);

  // load items from the appropriate per-user key when the auth status changes
  useEffect(() => {
    if (!isLoaded) return;

    let cancelled = false;
    let itemsToLoad: CartItem[] = [];

    if (isSignedIn && userId) {
      const key = `${CART_STORAGE_KEY}_${userId}`;

      // prefer a previously saved user-specific cart
      const storedUser = window.localStorage.getItem(key);
      if (storedUser) {
        try {
          const parsed = JSON.parse(storedUser) as CartItem[];
          itemsToLoad = Array.isArray(parsed) ? parsed : [];
        } catch {
          window.localStorage.removeItem(key);
          itemsToLoad = [];
        }
      } else {
        // if nothing for this user yet, see if there is an anonymous cart and migrate it
        const anon = window.localStorage.getItem(CART_STORAGE_KEY);
        if (anon) {
          try {
            const parsed = JSON.parse(anon) as CartItem[];
            itemsToLoad = Array.isArray(parsed) ? parsed : [];
          } catch {
            // ignore malformed anonymous store
          }
          window.localStorage.removeItem(CART_STORAGE_KEY);
        }
      }
    }

    queueMicrotask(() => {
      if (!cancelled) {
        setItems(itemsToLoad);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [isLoaded, isSignedIn, userId]);

  // persist items for the signed‑in user only
  useEffect(() => {
    if (isSignedIn && userId) {
      const key = `${CART_STORAGE_KEY}_${userId}`;
      window.localStorage.setItem(key, JSON.stringify(items));
    }
  }, [items, isSignedIn, userId]);

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    const before = previousItems.current;
    previousItems.current = items;
    const actions = pendingActions.current.splice(0);

    for (const { type, slug } of actions) {
      const previous = before.find((item) => item.productSlug === slug);
      const current = items.find((item) => item.productSlug === slug);
      if (type === "remove") {
        if (previous && !current) toast.info(`${previous.name} removed from cart`);
      } else if (current && current.quantity > (previous?.quantity ?? 0)) {
        if (previous) {
          toast.success(`${current.name} quantity updated`, `Now ${current.quantity} in cart`);
        } else {
          toast.success(`${current.name} added to cart`, `Quantity: ${current.quantity}`);
        }
      }
    }
  }, [items, toast]);

  const addToCart = useCallback(
    (product: Product, quantity = 1) => {
      if (!isSignedIn) {
        toast.info("Please sign in to add items to your cart.");
        return;
      }

      pendingActions.current.push({ type: "add", slug: product.slug });
      setItems((prevItems) => {
        const existing = prevItems.find(
          (item) => item.productSlug === product.slug,
        );
        if (existing) {
          return prevItems.map((item) =>
            item.productSlug === product.slug
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          );
        }
        return [
          ...prevItems,
          {
            sku: product.sku,
            productSlug: product.slug,
            name: product.name,
            unitPricePkr: product.basePricePkr,
            quantity,
          },
        ];
      });
    },
    [isSignedIn, toast],
  );

  const removeFromCart = useCallback((productSlug: string) => {
    pendingActions.current.push({ type: "remove", slug: productSlug });
    setItems((prevItems) =>
      prevItems.filter((item) => item.productSlug !== productSlug),
    );
  }, []);
  const setQuantity = useCallback((productSlug: string, quantity: number) => {
    setItems((prevItems) =>
      prevItems
        .map((item) =>
          item.productSlug === productSlug ? { ...item, quantity } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotalPkr = items.reduce(
      (sum, item) => sum + item.quantity * item.unitPricePkr,
      0,
    );
    return {
      items,
      itemCount,
      subtotalPkr,
      addToCart,
      removeFromCart,
      setQuantity,
      clearCart,
    };
  }, [addToCart, clearCart, items, removeFromCart, setQuantity]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider.");
  }
  return context;
}
