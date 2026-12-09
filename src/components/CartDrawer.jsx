import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice, deliveryFreeFrom } from '../data/products.js';

export default function CartDrawer() {
  const { items, dispatch, totalSum, totalQty } = useCart();
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => {
    const h = () => setOpen(true);
    window.addEventListener('flora:open-cart', h);
    return () => window.removeEventListener('flora:open-cart', h);
  }, []);

  useEffect(() => {
    if (open && closeRef.current) closeRef.current.focus();
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const remaining = Math.max(0, deliveryFreeFrom - totalSum);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="drawer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
          <motion.aside className="drawer" role="dialog" aria-label="Корзина" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: 0.3 }}>
            <div className="drawer-head">
              <h2>Корзина ({totalQty})</h2>
              <button ref={closeRef} className="drawer-close" onClick={() => setOpen(false)} aria-label="Закрыть корзину">✕</button>
            </div>
            {items.length === 0 ? (
              <p className="drawer-empty">Пока пусто. Загляните в каталог 🌸</p>
            ) : (
              <ul className="cart-list">
                {items.map(i => (
                  <li key={i.id} className="cart-item">
                    <div>
                      <strong>{i.title}</strong>
                      <div className="cart-price">{formatPrice(i.price)} × {i.qty}</div>
                    </div>
                    <div className="cart-qty">
                      <button onClick={() => dispatch({ type: 'DEC', id: i.id })} aria-label="Уменьшить">−</button>
                      <span>{i.qty}</span>
                      <button onClick={() => dispatch({ type: 'INC', id: i.id })} aria-label="Увеличить">+</button>
                    </div>
                    <button className="cart-remove" onClick={() => dispatch({ type: 'REMOVE', id: i.id })} aria-label="Удалить">✕</button>
                  </li>
                ))}
              </ul>
            )}
            <div className="drawer-foot">
              <div className="cart-total">Итого: <strong>{formatPrice(totalSum)}</strong></div>
              {remaining > 0
                ? <p className="cart-hint">До бесплатной доставки: {formatPrice(remaining)}</p>
                : <p className="cart-hint cart-hint-free">🎉 Бесплатная доставка!</p>}
              <button
                className="btn-submit"
                disabled={!items.length}
                onClick={() => { alert('Заказ оформлен! (Демо)'); dispatch({ type: 'CLEAR' }); setOpen(false); }}
              >
                Оформить заказ
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}