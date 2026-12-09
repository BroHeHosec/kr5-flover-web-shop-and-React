import { useState } from 'react';
import { DndContext, useDraggable } from '@dnd-kit/core';
import { motion } from 'framer-motion';

// Компонент одного цветка, который можно таскать
function DraggableFlower({ stem, onRemove }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: stem.uid,
  });

  // Объединяем стартовые координаты (left/top) с текущим смещением при перетаскивании
  const style = {
    position: 'absolute',
    left: `${stem.x}%`,
    top: `${stem.y}%`,
    transform: `translate(-50%, -50%) translate3d(${transform?.x || 0}px, ${transform?.y || 0}px, 0)`,
    cursor: transform ? 'grabbing' : 'grab',
    touchAction: 'none', // Важно для тача на телефонах
    zIndex: transform ? 50 : 1,
  };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      className="bouquet-stem"
      initial={{ scale: 0, rotate: -30 }}
      animate={{ scale: 1, rotate: 0 }}
      whileHover={{ scale: 1.15, rotate: -5 }}
      onClick={() => onRemove(stem.uid)}
      title="Тащите, чтобы двигать. Кликните, чтобы убрать"
      {...listeners}
      {...attributes}
    >
      <span style={{ fontSize: `${34 + (stem.x % 3) * 6}px` }}>{stem.emoji}</span>
    </motion.div>
  );
}

export default function BouquetCanvas({ stems, onRemove, onMove }) {
  const [activeId, setActiveId] = useState(null);

  if (!stems.length) {
    return (
      <div className="bouquet-area">
        <p className="bouquet-empty">Кликайте цветы слева, чтобы добавить их в букет 🌸</p>
      </div>
    );
  }

  // Когда отпускаем цветок — сохраняем новые координаты
  const handleDragEnd = (event) => {
    setActiveId(null);
    const { active, delta } = event;
    if (!delta.x && !delta.y) return; // Если просто кликнули (удаление), ничего не двигаем

    // Находим цветок, который двигали
    const stem = stems.find(s => s.uid === active.id);
    if (stem) {
      // Переводим пиксели в проценты. 
      // Приблизительно: 1% ширины контейнера ≈ 4 пикселям (зависит от размера экрана)
      // Чтобы было точнее, можно замерить ширину контейнера, но для визуала сойдет и так.
      const newX = Math.min(95, Math.max(5, stem.x + delta.x * 0.15));
      const newY = Math.min(95, Math.max(5, stem.y + delta.y * 0.15));
      onMove(stem.uid, newX, newY);
    }
  };

  return (
    <div className="bouquet-area">
      <div className="bouquet-vase">
        <DndContext onDragEnd={handleDragEnd} onDragStart={(e) => setActiveId(e.active.id)}>
          {stems.map((s) => (
            <DraggableFlower key={s.uid} stem={s} onRemove={onRemove} />
          ))}
        </DndContext>
      </div>
    </div>
  );
}