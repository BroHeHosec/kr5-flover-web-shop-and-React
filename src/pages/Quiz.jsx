import { useReducer, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams, Link } from 'react-router-dom';
import { products, formatPrice } from '../data/products.js';
import { useCart } from '../context/CartContext.jsx';
import { OCCASIONS, MOODS, RECIPIENTS, BUDGETS, scoreProducts, generateCardText } from '../features/quiz/quizLogic.js';

const initialState = { step: 0, answers: { occasion: '', mood: '', budget: '', recipient: '' } };

function reducer(state, action) {
  switch (action.type) {
    case 'SET_ANSWER': return { ...state, answers: { ...state.answers, [action.key]: action.value } };
    case 'NEXT': return { ...state, step: state.step + 1 };
    case 'BACK': return { ...state, step: Math.max(0, state.step - 1) };
    case 'RESET': return initialState;
    default: return state;
  }
}

const STEPS = [
  { key: 'occasion', title: 'Какой повод?', options: OCCASIONS },
  { key: 'mood', title: 'Какое настроение?', options: MOODS },
  { key: 'budget', title: 'Какой бюджет?', options: BUDGETS },
  { key: 'recipient', title: 'Для кого букет?', options: RECIPIENTS }
];

export default function Quiz() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [params, setParams] = useSearchParams();
  const { dispatch: cartDispatch } = useCart();

  // синхронизация с URL (шаринг + переход из календаря)
  useEffect(() => {
    const urlAnswers = {};
    ['occasion', 'mood', 'budget', 'recipient'].forEach(k => {
      const v = params.get(k);
      if (v) urlAnswers[k] = v;
    });
    if (Object.keys(urlAnswers).length) {
      Object.entries(urlAnswers).forEach(([k, v]) => dispatch({ type: 'SET_ANSWER', key: k, value: v }));
      if (Object.keys(urlAnswers).length >= 2) {
        const step = Math.min(Object.keys(urlAnswers).length, STEPS.length);
        for (let i = 0; i < step; i++) dispatch({ type: 'NEXT' });
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const next = new URLSearchParams();
    Object.entries(state.answers).forEach(([k, v]) => { if (v) next.set(k, v); });
    setParams(next, { replace: true });
  }, [state.answers, setParams]);

  const isFinished = state.step >= STEPS.length;
  const recommendations = useMemo(() => isFinished ? scoreProducts(products, state.answers) : [], [isFinished, state.answers]);
  const cardText = useMemo(() => isFinished ? generateCardText(state.answers) : '', [isFinished, state.answers]);
  const currentStep = STEPS[state.step];

  return (
    <section className="quiz-section">
      <div className="quiz-progress">
        {STEPS.map((_, i) => <div key={i} className={`quiz-dot ${i <= state.step ? 'done' : ''}`} />)}
      </div>

      <AnimatePresence mode="wait">
        {!isFinished ? (
          <motion.div key={state.step} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.25 }} className="quiz-step">
            <h1>{currentStep.title}</h1>
            <div className="quiz-options">
              {currentStep.options.map(opt => {
                const isActive = state.answers[currentStep.key] === opt.id;
                return (
                  <button
                    key={opt.id}
                    className={`quiz-option ${isActive ? 'active' : ''}`}
                    onClick={() => {
                      dispatch({ type: 'SET_ANSWER', key: currentStep.key, value: opt.id });
                      setTimeout(() => dispatch({ type: 'NEXT' }), 180);
                    }}
                    style={opt.colors ? { '--c1': opt.colors[0], '--c2': opt.colors[1] } : undefined}
                  >
                    {opt.emoji && <span className="quiz-emoji">{opt.emoji}</span>}
                    {opt.label}
                  </button>
                );
              })}
            </div>
            {state.step > 0 && <button className="quiz-back" onClick={() => dispatch({ type: 'BACK' })}>← Назад</button>}
          </motion.div>
        ) : (
          <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="quiz-result">
            <h1>Мы подобрали для вас 🌸</h1>
            <div className="catalog-grid">
              {recommendations.map(p => (
                <div className="card" key={p.id}>
                  <img src={p.img} alt={p.title} />
                  <div className="card-body">
                    <h3>{p.title}</h3>
                    <p className="card-desc">{p.desc}</p>
                    <div className="card-footer">
                      <span className="price">{formatPrice(p.price)}</span>
                      <button className="btn-card" onClick={() => cartDispatch({ type: 'ADD', item: p })}>В корзину</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="quiz-card-text">
              <h2>Готовая открытка</h2>
              <p>{cardText}</p>
              <button className="btn-outline" onClick={() => navigator.clipboard?.writeText(cardText)}>Скопировать текст</button>
            </div>
            <div className="quiz-actions">
              <button className="btn-outline" onClick={() => dispatch({ type: 'RESET' })}>Пройти заново</button>
              <Link className="btn-primary" to="/builder">Докрутить в конструкторе</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}