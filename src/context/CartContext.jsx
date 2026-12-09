import { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'flora_cart_v1';

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const exists = state.find(i => i.id === action.item.id);
      if (exists) return state.map(i => i.id === action.item.id ? { ...i, qty: i.qty + (action.qty || 1) } : i);
      return [...state, { ...action.item, qty: action.qty || 1 }];
    }
    case 'REMOVE': return state.filter(i => i.id !== action.id);
    case 'INC': return state.map(i => i.id === action.id ? { ...i, qty: i.qty + 1 } : i);
    case 'DEC': return state.map(i => i.id === action.id ? { ...i, qty: i.qty - 1 } : i).filter(i => i.qty > 0);
    case 'CLEAR': return [];
    default: return state;
  }
}

function init() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, [], init);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);
  const totalQty = items.reduce((s, i) => s + i.qty, 0);
  const totalSum = items.reduce((s, i) => s + i.price * i.qty, 0);
  return (
    <CartContext.Provider value={{ items, dispatch, totalQty, totalSum }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be inside CartProvider');
  return ctx;
}