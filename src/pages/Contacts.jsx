import { useState } from 'react';

const FAQ = [
  { q: 'Как сохранить букет свежим как можно дольше?', a: (<><p>Чтобы цветы радовали вас как можно дольше, мы рекомендуем:</p><ul><li><strong>Подрежьте стебли:</strong> острым ножом под углом 45 градусов перед тем, как поставить в воду.</li><li><strong>Меняйте воду:</strong> каждые 24 часа, добавляя специальную подкормку.</li><li><strong>Избегайте сквозняков:</strong> не ставьте вазу рядом с отопительными приборами, под прямыми солнечными лучами или рядом с фруктами.</li></ul></>) },
  { q: 'Можно ли заказать доставку цветов на конкретное время?', a: <p>Да, при оформлении заказа вы можете выбрать удобный интервал доставки (с точностью до 2 часов).</p> },
  { q: 'Что делать, если цветы из букета завяли слишком быстро?', a: <p>Мы гарантируем свежесть букетов минимум 3 дня. Пришлите фото менеджеру в течение 48 часов — заменим или вернём деньги.</p> },
  { q: 'Можно ли изменить или отменить заказ?', a: <p>Да, не позднее чем за 12 часов до интервала доставки.</p> },
  { q: 'Есть ли у вас корпоративные скидки?', a: <p>Да, работаем по договору, для регулярных заказов — специальные условия.</p> }
];

export default function Contacts() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <>
      <section className="contacts-section" aria-labelledby="contacts-title">
        <div className="section-title">
          <h1 id="contacts-title">Как нас найти</h1>
          <p>Мы всегда рады помочь вам и подобрать идеальный букет.</p>
        </div>
        <div className="contacts-container">
          <div className="contact-info-card">
            <h2>Контактная информация</h2>
            <div className="contact-item">
              <div className="contact-icon" aria-hidden="true">📍</div>
              <div className="contact-text"><h3>Адрес магазина</h3><p>Москва, ул. Цветочная, 15</p></div>
            </div>
            <div className="contact-item">
              <div className="contact-icon" aria-hidden="true">📞</div>
              <div className="contact-text"><h3>Телефон</h3><p><a href="tel:+74951234567">+7 (495) 123-45-67</a></p></div>
            </div>
            <div className="contact-item">
              <div className="contact-icon" aria-hidden="true">✉️</div>
              <div className="contact-text"><h3>Электронная почта</h3><p><a href="mailto:hello@flora.ru">hello@flora.ru</a></p></div>
            </div>
            <div className="contact-item">
              <div className="contact-icon" aria-hidden="true">🕒</div>
              <div className="contact-text"><h3>Режим работы</h3><p>Ежедневно, 09:00–21:00</p></div>
            </div>
            <div className="contact-socials">
              <h3>Способы связи</h3>
              <div className="social-buttons">
                <a href="#" className="btn-social">Чат на сайте</a>
                <a href="#" className="btn-social">Telegram</a>
                <a href="#" className="btn-social">WhatsApp</a>
              </div>
            </div>
          </div>
          <div className="contact-map">
            <iframe
              src="https://yandex.ru/map-widget/v1/?ll=37.632893%2C55.825710&z=14&pt=37.632893,55.825710,pm2rdl"
              width="100%" height="100%" frameBorder="0" allowFullScreen
              title="Карта: Москва, ул. Цветочная, 15" loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="faq-section" aria-labelledby="faq-title">
        <div className="section-title">
          <h2 id="faq-title">Частые вопросы</h2>
          <p>Ответы на то, что чаще всего спрашивают наши клиенты.</p>
        </div>
        <div className="faq-container">
          {FAQ.map((item, i) => {
            const isOpen = openIdx === i;
            return (
              <div className={`faq-item ${isOpen ? 'active' : ''}`} key={i}>
                <button
                  className="faq-question"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                  onClick={() => setOpenIdx(isOpen ? -1 : i)}
                >
                  {item.q}
                  <span className="faq-icon" aria-hidden="true">▼</span>
                </button>
                <div className="faq-answer" id={`faq-answer-${i}`} hidden={!isOpen}>
                  {item.a}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}