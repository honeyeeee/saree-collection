"use client";

// Guest bag — localStorage me save, koi login nahi.
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const STORAGE_KEY = "tantara-bag-v1";
const Ctx = createContext(null);

function makeKey(id, options) {
  return `${id}#${Object.values(options).sort().join("|")}`;
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      // corrupt storage — khali bag se shuru
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // storage full / private mode — demo me ignore
    }
  }, [items, ready]);

  const value = useMemo(
    () => ({
      ready,
      items,
      count: items.reduce((sum, item) => sum + item.qty, 0),
      subtotal: items.reduce((sum, item) => sum + item.price * item.qty, 0),
      addItem: (item) => {
        const key = makeKey(item.id, item.options);
        setItems((prev) => {
          const existing = prev.find((entry) => entry.key === key);
          if (existing) {
            return prev.map((entry) =>
              entry.key === key
                ? { ...entry, qty: entry.qty + item.qty }
                : entry
            );
          }
          return [...prev, { ...item, key }];
        });
      },
      setQty: (key, qty) =>
        setItems((prev) =>
          qty <= 0
            ? prev.filter((entry) => entry.key !== key)
            : prev.map((entry) =>
                entry.key === key ? { ...entry, qty } : entry
              )
        ),
      removeItem: (key) =>
        setItems((prev) => prev.filter((entry) => entry.key !== key)),
      clear: () => setItems([]),
    }),
    [items, ready]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart ko CartProvider ke andar use karo");
  return ctx;
}
