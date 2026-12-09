import { useParams, Link } from 'react-router-dom';
import BouquetScene from '../features/ar/BouquetScene.jsx';

// Токен вида: base64(JSON({ text, seed }))
function decodeToken(token) {
  try {
    const json = atob(token);
    return JSON.parse(json);
  } catch {
    return { text: 'С наилучшими пожеланиями!', seed: 1 };
  }
}

export default function CardViewer() {
  const { token } = useParams();
  const { text, seed } = decodeToken(token);

  return (
    <section className="card-viewer-section">
      <h1 style={{ fontSize: 'clamp(24px, 6vw, 36px)', marginBottom: 8 }}>🌸 Вам открытка</h1>
      <p style={{ color: '#777', marginBottom: 24 }}>Покрутите мышкой, чтобы рассмотреть букет</p>
      <div className="card-scene">
        <BouquetScene seed={seed} />
      </div>
      <p className="card-message">{text}</p>
      <div className="card-actions">
        <Link className="btn-primary" to="/catalog">Заказать такой же букет</Link>
        <Link className="btn-outline" to="/">На главную</Link>
      </div>
    </section>
  );
}