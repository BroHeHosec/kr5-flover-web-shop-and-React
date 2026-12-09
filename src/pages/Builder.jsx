import { useReducer, useMemo, useEffect } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { MAX_STEMS, MIN_STEMS, FREE_GREENERY_MIN } from '../features/builder/flowers.js';
import FlowerPalette from '../features/builder/FlowerPalette.jsx';
import BouquetCanvas from '../features/builder/BouquetCanvas.jsx';
import { formatPrice } from '../data/products.js';

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      if (state.length >= MAX_STEMS) return state;
      // Генерируем случайные координаты в пределах 20% - 80%, чтобы цветы не спавнились друг на друге
      const randomX = 20 + Math.random() * 60;
      const randomY = 20 + Math.random() * 60;
      return [...state, { ...action.flower, uid: crypto.randomUUID(), x: randomX, y: randomY }];
    }
    case 'MOVE':
      return state.map(s => s.uid === action.uid ? { ...s, x: action.x, y: action.y } : s);
    case 'REMOVE':
      return state.filter(s => s.uid !== action.uid);
    case 'CLEAR':
      return [];
    case 'LOAD':
      return action.stems;
    default:
      return state;
  }
}

export default function Builder() {
  const [saved, setSaved] = useLocalStorage('flora_bouquet_v1', []);
  const [stems, dispatch] = useReducer(reducer, saved, s => s);
  const { dispatch: cartDispatch } = useCart();

  useEffect(() => {
    setSaved(stems);
  }, [stems, setSaved]);

  const summary = useMemo(() => {
    const byType = {};
    stems.forEach(s => { byType[s.label] = (byType[s.label] || 0) + 1; });
    const total = stems.reduce((sum, s) => sum + s.price, 0);
    const hasGreenery = stems.some(s => s.id === 'greenery');
    const warnings = [];
    if (stems.length > 0 && stems.length < MIN_STEMS) warnings.push(`Минимум ${MIN_STEMS} стеблей для букета`);
    if (!hasGreenery && stems.length >= FREE_GREENERY_MIN) warnings.push('Добавьте зелени для сбалансированного букета');
    return { byType, total, warnings, count: stems.length };
  }, [stems]);

  const addToCart = () => {
    cartDispatch({
      type: 'ADD',
      item: {
        id: `custom-${Date.now()}`,
        title: 'Свой букет',
        price: summary.total,
        desc: stems.map(s => s.label).join(', '),
        img: '/img/букет цветов на главную.jpg',
        qty: 1
      }
    });
    window.dispatchEvent(new CustomEvent('flora:open-cart'));
  };

  return (
    <section className="builder-section">
      <FlowerPalette onAdd={(f) => dispatch({ type: 'ADD', flower: f })} />

      <div>
        <BouquetCanvas
          stems={stems}
          onRemove={(uid) => dispatch({ type: 'REMOVE', uid })}
          onMove={(uid, x, y) => dispatch({ type: 'MOVE', uid, x, y })}
        />
        <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
          <button className="btn-outline" onClick={() => dispatch({ type: 'CLEAR' })} disabled={!stems.length}>Очистить</button>
        </div>
      </div>

      <div className="builder-summary">
        <h2>Ваш букет</h2>
        <div className="summary-row"><span>Стеблей:</span><strong>{summary.count} / {MAX_STEMS}</strong></div>
        {Object.entries(summary.byType).map(([label, n]) => (
          <div className="summary-row" key={label}><span>{label}:</span><span>{n} шт.</span></div>
        ))}
        <div className="summary-total"><span>Итого:</span><span>{formatPrice(summary.total)}</span></div>

        {summary.warnings.map((w, i) => <div className="summary-warnings" key={i}>{w}</div>)}
        {stems.length >= MIN_STEMS && !summary.warnings.length && (
          <div className="summary-ok">✓ Букет готов к заказу</div>
        )}

        <button
          className="btn-submit"
          style={{ marginTop: 16 }}
          disabled={stems.length < MIN_STEMS}
          onClick={addToCart}
        >
          В корзину
        </button>
      </div>
    </section>
  );
}