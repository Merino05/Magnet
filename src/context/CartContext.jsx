import { createContext, useContext, useEffect, useState } from "react";
const Ctx = createContext(null);
export const useCart = () => useContext(Ctx);
const load = () => {
  try {
    const v = JSON.parse(localStorage.getItem("cart"));
    return Array.isArray(v)?v.map(i=>({...i,key:i.key||String(i.id)})):[];
  } catch {
    return [];
  }
};
export function CartProvider({ children }) {
  const [items, setItems] = useState(load);
  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(items));
    } catch {
      /* حافظه در دسترس نیست */
    }
  }, [items]);
  const add = (p, { size = null, qty = 1 } = {}) => {
    const key = size ? `${p.id}-${size}` : String(p.id);
    setItems((s) =>
      s.some((i) => i.key === key)
        ? s.map((i) =>
            i.key === key ? { ...i, qty: Math.min(10, i.qty + qty) } : i,
          )
        : [...s, { key, id: p.id, title: p.title, price: p.price, size, qty }],
    );
  };
  const remove = (key) => setItems((s) => s.filter((i) => i.key !== key));
  const count = items.reduce((n, i) => n + i.qty, 0),
    total = items.reduce((n, i) => n + i.qty * i.price, 0);
  return (
    <Ctx.Provider value={{ items, add, remove, count, total }}>
      {children}
    </Ctx.Provider>
  );
}
