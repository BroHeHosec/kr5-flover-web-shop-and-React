import { NavLink } from 'react-router-dom';

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-inner">
          <div className="hero-content">
            <span className="badge">Свежие цветы каждый день</span>
            <h1 id="hero-title">Цветы, которые<br/>говорят за вас</h1>
            <p>Букеты от флористов с доставкой по Москве. Свежие розы, пионы и тюльпаны прямо к вашему празднику.</p>
            <div className="hero-buttons">
              <NavLink to="/contacts" className="btn-primary">Контакты</NavLink>
              <NavLink to="/catalog" className="btn-outline">Смотреть каталог</NavLink>
            </div>
          </div>
          <div className="hero-image">
            <img src="/img/букет цветов на главную.jpg" alt="Букет из свежих пионов и роз в пастельной упаковке" width="600" height="500" loading="eager" />
          </div>
        </div>
      </section>

      <section className="features" aria-labelledby="features-title">
        <div className="section-title">
          <span className="subtitle">НАШ ПОДХОД</span>
          <h2 id="features-title">ПОЧЕМУ ВЫБИРАЮТ НАС</h2>
        </div>
        <div className="features-grid">
          <div className="feature-item">
            <span className="feature-num" aria-hidden="true">01</span>
            <h3>ВЫ ТОЧНО ЗНАЕТЕ,<br/>КАКОЙ БУКЕТ<br/>ПОЛУЧИТЕ</h3>
            <p>Перед отправкой мы присылаем фото готовой композиции и согласовываем с вами. Никаких «ожидание/реальность». И да — используем свежие цветы, поэтому букет будет радовать вас не пару дней, а дольше.</p>
          </div>
          <div className="feature-item">
            <span className="feature-num" aria-hidden="true">02</span>
            <h3>КРАСОТА, КОТОРАЯ<br/>ПРОДОЛЖАЕТСЯ</h3>
            <p>После того как цветы отцветут, они остаются с вами — как арт-объект, аромат, элемент ритуала или заботы о себе. Это не разовый подарок, а опыт, который живет дальше.</p>
          </div>
          <div className="feature-image-top">
            <img src="/img/flower.png" alt="" aria-hidden="true" width="250" height="250" loading="lazy" />
          </div>
          <div className="feature-item">
            <span className="feature-num" aria-hidden="true">04</span>
            <h3>ПРИЧАСТНОСТЬ<br/>К СОСТОЯНИЮ</h3>
            <p>Берегиня — не просто символ нашего бренда. Через неё раскрывается мягкая сила, женственность и тишина, к которой хочется возвращаться.</p>
          </div>
          <div className="feature-image-bottom">
            <img src="/img/branch.png" alt="" aria-hidden="true" width="200" height="200" loading="lazy" />
          </div>
          <div className="feature-item">
            <span className="feature-num" aria-hidden="true">03</span>
            <h3>ЗАБОТА<br/>В ДЕТАЛЯХ</h3>
            <p>В каждом букете — послание: слова, которые поддерживают, согревают и замедляют. А дополнения в виде чаев, масел или камней усиливают это ощущение тепла.</p>
          </div>
          <div className="feature-item">
            <span className="feature-num" aria-hidden="true">05</span>
            <h3>БЕРЕЖНАЯ ДОСТАВКА<br/>И УПАКОВКА</h3>
            <p>Забрать заказ можно самостоятельно из нашего пространства, или мы организуем бережную доставку до адресата.</p>
          </div>
          <div className="feature-item">
            <span className="feature-num" aria-hidden="true">06</span>
            <h3>КОРПОРАТИВНЫЙ<br/>ЗАКАЗ</h3>
            <p>Мы работаем с корпоративными заказчиками по договору и безналичному расчету на условиях подписки или разовой закупки.</p>
          </div>
        </div>
      </section>

      <section className="catalog" aria-labelledby="catalog-title">
        <div className="catalog-header">
          <div className="section-title" style={{ textAlign: 'left', marginBottom: 0 }}>
            <h2 id="catalog-title">Популярные букеты</h2>
            <p>Самые любимые композиции наших клиентов.</p>
          </div>
          <NavLink to="/catalog" className="btn-outline" style={{ padding: '8px 16px', fontSize: 14 }}>Все букеты</NavLink>
        </div>
        <div className="catalog-grid">
          <div className="card">
            <img src="/img/15 пионов.jpg" alt="Букет из 15 пионовидных роз в пастельной упаковке" width="400" height="250" loading="lazy" />
            <div className="card-body">
              <h3>Нежность</h3>
              <p className="card-desc">15 пионовидных роз в пастельной упаковке.</p>
              <div className="card-footer">
                <span className="price">3 500 ₽</span>
                <button type="button" className="btn-card" aria-label="Добавить букет «Нежность» в корзину" onClick={() => window.dispatchEvent(new CustomEvent('flora:open-cart'))}>В корзину</button>
              </div>
            </div>
          </div>
          <div className="card">
            <img src="/img/25 роз.jpg" alt="Букет из 25 красных роз премиум-класса" width="400" height="250" loading="lazy" />
            <div className="card-body">
              <h3>Классика</h3>
              <p className="card-desc">25 красных роз премиум-класса с зеленью.</p>
              <div className="card-footer">
                <span className="price">4 200 ₽</span>
                <button type="button" className="btn-card" aria-label="Добавить букет «Классика» в корзину" onClick={() => window.dispatchEvent(new CustomEvent('flora:open-cart'))}>В корзину</button>
              </div>
            </div>
          </div>
          <div className="card">
            <img src="/img/35 тюльпанов.jpeg" alt="Микс из 35 разноцветных тюльпанов" width="400" height="250" loading="lazy" />
            <div className="card-body">
              <h3>Весеннее утро</h3>
              <p className="card-desc">Микс из 35 разноцветных тюльпанов.</p>
              <div className="card-footer">
                <span className="price">2 100 ₽</span>
                <button type="button" className="btn-card" aria-label="Добавить букет «Весеннее утро» в корзину" onClick={() => window.dispatchEvent(new CustomEvent('flora:open-cart'))}>В корзину</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}