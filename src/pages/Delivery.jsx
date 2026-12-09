import { useState } from 'react';

export default function Delivery() {
  const [form, setForm] = useState({
    senderName: '', senderPhone: '', recipientName: '', recipientPhone: '',
    address: '', deliveryDate: '', deliveryTime: '', comment: ''
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const setField = (k, v) => {
    setForm(prev => ({ ...prev, [k]: v }));
    setErrors(prev => ({ ...prev, [k]: null }));
  };

  const validateField = (id, msg) => {
    if (!form[id]?.trim()) {
      setErrors(prev => ({ ...prev, [id]: msg }));
      return false;
    }
    return true;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setSuccess(false);
    const checks = [
      validateField('senderName', 'Пожалуйста, укажите ваше имя'),
      validateField('senderPhone', 'Пожалуйста, укажите ваш телефон'),
      validateField('recipientName', 'Пожалуйста, укажите имя получателя'),
      validateField('recipientPhone', 'Пожалуйста, укажите телефон получателя'),
      validateField('address', 'Пожалуйста, укажите адрес доставки'),
      validateField('deliveryDate', 'Пожалуйста, выберите дату'),
      validateField('deliveryTime', 'Пожалуйста, выберите время')
    ];
    // дата не в прошлом
    if (form.deliveryDate) {
      const today = new Date(); today.setHours(0,0,0,0);
      const sel = new Date(form.deliveryDate);
      if (sel < today) {
        setErrors(prev => ({ ...prev, deliveryDate: 'Дата не может быть в прошлом' }));
        return;
      }
    }
    if (!checks.every(Boolean)) return;
    setSuccess(true);
    setForm({ senderName:'', senderPhone:'', recipientName:'', recipientPhone:'', address:'', deliveryDate:'', deliveryTime:'', comment:'' });
    setTimeout(() => setSuccess(false), 5000);
  };

  const Field = ({ id, label, type = 'text', placeholder, autoComplete, inputMode }) => {
    const err = errors[id];
    return (
      <div className="form-group">
        <label htmlFor={id}>{label}</label>
        <input
          id={id} name={id} type={type}
          className={`form-control ${err ? 'error' : ''}`}
          placeholder={placeholder} autoComplete={autoComplete} inputMode={inputMode}
          value={form[id]} onChange={e => setField(id, e.target.value)}
          aria-invalid={!!err} aria-describedby={err ? `${id}-error` : undefined}
          required aria-required="true"
        />
        {err && <div className="error-text" id={`${id}-error`} role="alert">{err}</div>}
      </div>
    );
  };

  return (
    <section className="delivery-section" aria-labelledby="delivery-title">
      <div className="delivery-info">
        <h1 id="delivery-title">Заказать<br/>доставку цветов</h1>
        <p className="delivery-desc">Оставьте заявку, и наш менеджер свяжется с вами для подтверждения деталей заказа и точного времени доставки.</p>
        <div className="info-card highlight-card">
          <strong>Выгодно:</strong> бесплатная доставка при заказе от 5000 ₽.
        </div>
        <div className="info-card">
          <h2>На связи</h2>
          <p><strong>Ежедневно:</strong> 09:00–21:00</p>
          <p><strong>Почта:</strong> <a href="mailto:hello@flora.ru">hello@flora.ru</a></p>
          <p><strong>Телефон:</strong> <a href="tel:+74951234567">+7 (495) 123-45-67</a></p>
        </div>
      </div>

      <div className="form-container">
        <form id="deliveryForm" noValidate onSubmit={onSubmit} aria-labelledby="form-title">
          <h2 id="form-title" className="visually-hidden">Форма заказа доставки</h2>
          <p className="form-note">Поля, отмеченные звёздочкой (*), обязательны для заполнения.</p>

          <div className="form-row">
            <Field id="senderName" label="Ваше имя *" placeholder="Как к вам обращаться?" autoComplete="name" />
            <Field id="senderPhone" label="Ваш телефон *" type="tel" placeholder="+7 (___) ___-__-__" autoComplete="tel" inputMode="tel" />
          </div>
          <div className="form-row">
            <Field id="recipientName" label="Имя получателя *" placeholder="Кому доставить букет?" />
            <Field id="recipientPhone" label="Телефон получателя *" type="tel" placeholder="+7 (___) ___-__-__" inputMode="tel" />
          </div>
          <Field id="address" label="Адрес доставки *" placeholder="Улица, дом, квартира/офис" autoComplete="street-address" />

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="deliveryDate">Дата доставки *</label>
              <input id="deliveryDate" name="deliveryDate" type="date" className={`form-control ${errors.deliveryDate ? 'error' : ''}`} value={form.deliveryDate} onChange={e => setField('deliveryDate', e.target.value)} required aria-required="true" aria-invalid={!!errors.deliveryDate} aria-describedby={errors.deliveryDate ? 'deliveryDate-error' : undefined} />
              {errors.deliveryDate && <div className="error-text" id="deliveryDate-error" role="alert">{errors.deliveryDate}</div>}
            </div>
            <div className="form-group">
              <label htmlFor="deliveryTime">Удобное время *</label>
              <select id="deliveryTime" name="deliveryTime" className={`form-control ${errors.deliveryTime ? 'error' : ''}`} value={form.deliveryTime} onChange={e => setField('deliveryTime', e.target.value)} required aria-required="true" aria-invalid={!!errors.deliveryTime} aria-describedby={errors.deliveryTime ? 'deliveryTime-error' : undefined}>
                <option value="">Выберите интервал</option>
                <option value="09:00-12:00">09:00 – 12:00</option>
                <option value="12:00-15:00">12:00 – 15:00</option>
                <option value="15:00-18:00">15:00 – 18:00</option>
                <option value="18:00-21:00">18:00 – 21:00</option>
              </select>
              {errors.deliveryTime && <div className="error-text" id="deliveryTime-error" role="alert">{errors.deliveryTime}</div>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="comment">Комментарий к заказу</label>
            <textarea id="comment" name="comment" className="form-control" rows="3" placeholder="Текст открытки, пожелания по звонку и т.д." value={form.comment} onChange={e => setField('comment', e.target.value)} />
          </div>

          <button type="submit" className="btn-submit">Оформить доставку</button>

          {success && (
            <div className="success-message" role="status" aria-live="polite" style={{ display: 'block' }}>
              Спасибо! Ваша заявка принята. Менеджер свяжется с вами в ближайшее время.
            </div>
          )}
        </form>
      </div>
    </section>
  );
}