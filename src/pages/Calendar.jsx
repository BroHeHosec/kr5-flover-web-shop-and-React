import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDates } from '../context/DatesContext.jsx';
import { exportToICS } from '../features/calendar/icsExport.js';
import { OCCASIONS } from '../features/quiz/quizLogic.js';

const MONTHS = ['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'];

function daysUntil(dateStr) {
  const today = new Date(); today.setHours(0,0,0,0);
  const d = new Date(dateStr); d.setHours(0,0,0,0);
  return Math.round((d - today) / 86400000);
}

export default function Calendar() {
  const { dates, addDate, removeDate } = useDates();
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [occasion, setOccasion] = useState('birthday');

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim() || !date) return;
    addDate({ title: title.trim(), date, occasion });
    setTitle(''); setDate(''); setOccasion('birthday');
  };

  const sorted = [...dates].sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <section className="calendar-section">
      <div className="section-title">
        <h1>Календарь важных дат</h1>
        <p>Добавляйте события — мы напомним за 3 дня и подскажем букет.</p>
      </div>

      <form className="calendar-form" onSubmit={submit}>
        <h2>Добавить событие</h2>
        <div className="calendar-inputs">
          <input type="text" placeholder="Название (например, День рождения мамы)" value={title} onChange={e => setTitle(e.target.value)} required />
          <input type="date" value={date} onChange={e => setDate(e.target.value)} required />
          <select value={occasion} onChange={e => setOccasion(e.target.value)}>
            {OCCASIONS.map(o => <option key={o.id} value={o.id}>{o.emoji} {o.label}</option>)}
          </select>
        </div>
        <button className="btn-submit" type="submit">Добавить</button>
      </form>

      {sorted.length === 0 ? (
        <div className="calendar-empty">
          Пока нет событий. Добавьте первое — и мы напомним о нём в шапке сайта.
        </div>
      ) : (
        <div className="calendar-list">
          {sorted.map(d => {
            const days = daysUntil(d.date);
            const dateObj = new Date(d.date);
            const cls = days < 0 ? 'past' : days <= 3 ? 'soon' : '';
            return (
              <div className={`calendar-item ${cls}`} key={d.id}>
                <div className="calendar-date-badge">
                  <span className="day">{dateObj.getDate()}</span>
                  <span className="month">{MONTHS[dateObj.getMonth()]}</span>
                </div>
                <div className="calendar-item-body">
                  <h3>{d.title}</h3>
                  <p>
                    {days < 0 ? 'Прошло' : days === 0 ? 'Сегодня 🎉' : `Через ${days} дн.`}
                    {d.occasion && ` · ${OCCASIONS.find(o => o.id === d.occasion)?.label || ''}`}
                  </p>
                </div>
                <div className="calendar-item-actions">
                  <Link to={`/quiz?occasion=${d.occasion || 'birthday'}`}>Подобрать букет</Link>
                  <button onClick={() => exportToICS(d)}>В .ics</button>
                  <button onClick={() => removeDate(d.id)}>Удалить</button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}