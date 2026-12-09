import { FLOWERS } from './flowers.js';

export default function FlowerPalette({ onAdd }) {
  return (
    <div className="builder-palette">
      <h2>Цветы</h2>
      {FLOWERS.map(f => (
        <button key={f.id} className="palette-item" onClick={() => onAdd(f)}>
          <span className="palette-emoji">{f.emoji}</span>
          <span>{f.label}</span>
          <span className="palette-price">{f.price} ₽</span>
        </button>
      ))}
    </div>
  );
}