import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useDates } from '../context/DatesContext.jsx';

function daysUntil(dateStr) {
  const today = new Date(); today.setHours(0,0,0,0);
  const d = new Date(dateStr); d.setHours(0,0,0,0);
  return Math.round((d - today) / 86400000);
}

export default function Header() {
  const { totalQty } = useCart();
  const { dates } = useDates();

  const upcoming = dates
    .map(d => ({ ...d, days: daysUntil(d.date) }))
    .filter(d => d.days >= 0)
    .sort((a, b) => a.days - b.days)[0];

  const navClass = ({ isActive }) => (isActive ? 'active' : '');

  return (
    <>
      {upcoming && upcoming.days <= 3 && (
        <div className="upcoming-banner">
          🎁 {upcoming.title} через {upcoming.days === 0 ? 'сегодня' : `${upcoming.days} дн.`}
          {' — '}
          <NavLink to={`/quiz?occasion=${encodeURIComponent(upcoming.occasion || 'birthday')}`}>
            подобрать букет →
          </NavLink>
        </div>
      )}
      <header className="site-header">
        <div className="header-inner">
          <NavLink to="/" className="logo" aria-label="Flora — на главную">🌸 Flora</NavLink>
          <nav className="main-nav" aria-label="Основная навигация">
            <ul>
              <li><NavLink to="/" className={navClass} end>Главная</NavLink></li>
              <li><NavLink to="/catalog" className={navClass}>Каталог</NavLink></li>
              <li><NavLink to="/quiz" className={navClass}>Подбор</NavLink></li>
              <li><NavLink to="/builder" className={navClass}>Конструктор</NavLink></li>
              <li><NavLink to="/calendar" className={navClass}>Календарь</NavLink></li>
              <li><NavLink to="/delivery" className={navClass}>Доставка</NavLink></li>
              <li><NavLink to="/contacts" className={navClass}>Контакты</NavLink></li>
              <li>
                <button
                  type="button"
                  className="btn-header"
                  aria-label={`Корзина, товаров: ${totalQty}`}
                  onClick={() => window.dispatchEvent(new CustomEvent('flora:open-cart'))}
                >
                  Корзина ({totalQty})
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}