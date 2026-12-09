import { NavLink } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-col">
          <NavLink to="/" className="logo" aria-label="Flora — на главную">🌸 Flora</NavLink>
          <p>Создаем настроение с помощью цветов. Свежие букеты каждый день с доставкой по Москве.</p>
        </div>
        <div className="footer-col">
          <h4>Навигация</h4>
          <ul>
            <li><NavLink to="/">🏠 Главная</NavLink></li>
            <li><NavLink to="/catalog">🧺 Каталог</NavLink></li>
            <li><NavLink to="/quiz">🌸 Подбор</NavLink></li>
            <li><NavLink to="/builder">💐 Конструктор</NavLink></li>
            <li><NavLink to="/calendar">📅 Календарь</NavLink></li>
            <li><NavLink to="/delivery">🚗 Доставка</NavLink></li>
            <li><NavLink to="/contacts">☎️ Контакты</NavLink></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Связаться</h4>
          <ul>
            <li><a href="mailto:hello@flora.ru">✉️ hello@flora.ru</a></li>
            <li><a href="tel:+74951234567">☎️ +7 (495) 123-45-67</a></li>
            <li>🕰️ Ежедневно, 09:00–21:00</li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Адрес</h4>
          <p>📍 Москва, ул. Цветочная, 15</p>
          <NavLink to="/catalog" className="btn-footer">Каталог</NavLink>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 Flora. Все права защищены.</p>
      </div>
    </footer>
  );
}