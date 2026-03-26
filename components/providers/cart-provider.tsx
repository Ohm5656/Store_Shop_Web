"use client";

import type { ReactNode } from "react";
import { createContext, useCallback, useContext, useEffect, useState } from "react";

import { CartDrawer } from "@/components/cart/cart-drawer";
import type { CartLineInput, CartState } from "@/types/commerce";

type CartContextValue = {
  cart: CartState;
  error: string | null;
  isLoading: boolean;
  isPending: boolean;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (input: CartLineInput) => Promise<void>;
  updateItem: (lineId: string, quantity: number) => Promise<void>;
  removeItem: (lineId: string) => Promise<void>;
  refreshCart: () => Promise<void>;
};

const emptyCart: CartState = {
  id: null,
  provider: "mock",
  checkoutUrl: null,
  canCheckout: false,
  currencyCode: "USD",
  totalQuantity: 0,
  subtotal: 0,
  total: 0,
  lines: []
};

const CartContext = createContext<CartContextValue | null>(null);

async function handleCartResponse(response: Response) {
  const payload = (await response.json()) as { cart?: CartState; error?: string };

  if (!response.ok || !payload.cart) {
    throw new Error(payload.error ?? "Unable to update cart.");
  }

  return payload.cart;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartState>(emptyCart);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isPending, setIsPending] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const refreshCart = useCallback(async () => {
    try {
      const response = await fetch("/api/cart", {
        method: "GET",
        cache: "no-store"
      });
      const nextCart = await handleCartResponse(response);
      setCart(nextCart);
      setError(null);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Unable to load cart.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshCart();
  }, [refreshCart]);

  const addItem = async (input: CartLineInput) => {
    setIsPending(true);
    try {
      const response = await fetch("/api/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(input)
      });
      const nextCart = await handleCartResponse(response);
      setCart(nextCart);
      setError(null);
      setIsDrawerOpen(true);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Unable to add item to cart.");
    } finally {
      setIsPending(false);
    }
  };

  const updateItem = async (lineId: string, quantity: number) => {
    setIsPending(true);
    try {
      const response = await fetch("/api/cart/lines", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ lineId, quantity })
      });
      const nextCart = await handleCartResponse(response);
      setCart(nextCart);
      setError(null);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Unable to update cart line.");
    } finally {
      setIsPending(false);
    }
  };

  const removeItem = async (lineId: string) => {
    setIsPending(true);
    try {
      const response = await fetch("/api/cart/lines", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ lineId })
      });
      const nextCart = await handleCartResponse(response);
      setCart(nextCart);
      setError(null);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Unable to remove cart line.");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        error,
        isLoading,
        isPending,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addItem,
        updateItem,
        removeItem,
        refreshCart
      }}
    >
      {children}
      <CartDrawer
        cart={cart}
        isOpen={isDrawerOpen}
        isPending={isPending}
        onClose={() => setIsDrawerOpen(false)}
        onDecrease={(lineId, quantity) => void updateItem(lineId, Math.max(0, quantity - 1))}
        onIncrease={(lineId, quantity) => void updateItem(lineId, quantity + 1)}
        onRemove={(lineId) => void removeItem(lineId)}
      />
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider.");
  }

  return context;
}
