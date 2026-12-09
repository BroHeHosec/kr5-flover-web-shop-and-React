export const OCCASIONS = [
  { id: 'birthday', label: 'День рождения', emoji: '🎂' },
  { id: 'date', label: 'Свидание', emoji: '💕' },
  { id: 'sorry', label: 'Извинение', emoji: '🙏' },
  { id: 'just', label: 'Просто так', emoji: '🌷' },
  { id: 'corp', label: 'Корпоратив', emoji: '🎉' },
  { id: 'sympathy', label: 'Соболезнование', emoji: '🕊️' }
];

export const MOODS = [
  { id: 'tender', label: 'Нежность', colors: ['#f2b8c6', '#fce8ed'] },
  { id: 'passion', label: 'Страсть', colors: ['#b84a6d', '#8c2e4b'] },
  { id: 'fresh', label: 'Свежесть', colors: ['#c9e4c5', '#f0f7e6'] },
  { id: 'sad', label: 'Сдержанность', colors: ['#d6d6d6', '#f4f4f4'] },
  { id: 'gratitude', label: 'Благодарность', colors: ['#f5d491', '#fbf3df'] }
];

export const RECIPIENTS = [
  { id: 'mom', label: 'Маме' },
  { id: 'gf', label: 'Девушке' },
  { id: 'colleague', label: 'Коллеге' },
  { id: 'self', label: 'Себе' }
];

export const BUDGETS = [
  { id: 'low', label: 'до 3 000 ₽', min: 0, max: 3000 },
  { id: 'mid', label: '3 000 – 5 000 ₽', min: 3000, max: 5000 },
  { id: 'high', label: 'от 5 000 ₽', min: 5000, max: Infinity }
];

export function scoreProducts(products, answers) {
  return products
    .map(p => {
      let score = 0;
      const budget = BUDGETS.find(b => b.id === answers.budget);
      if (budget && p.price >= budget.min && p.price <= budget.max) score += 5;
      if (answers.mood === 'passion' && p.type === 'roses') score += 4;
      if (answers.mood === 'tender' && p.type === 'peonies') score += 4;
      if (answers.mood === 'fresh' && p.type === 'tulips') score += 4;
      if (answers.mood === 'sad' && p.type === 'peonies') score += 2;
      if (answers.mood === 'gratitude' && (p.type === 'mix' || p.type === 'tulips')) score += 3;
      if (answers.occasion === 'birthday' && p.price >= 3000) score += 2;
      if (answers.occasion === 'date' && p.type === 'roses') score += 3;
      if (answers.occasion === 'sorry' && p.type === 'roses') score += 2;
      if (answers.occasion === 'corp' && p.price >= 4000) score += 2;
      if (answers.occasion === 'sympathy' && p.type === 'peonies') score += 1;
      return { product: p, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(x => x.product);
}

export function generateCardText(answers) {
  const { occasion, mood, recipient } = answers;
  const to = { mom: 'Мамочка', gf: 'Любимая', colleague: 'Коллега', self: 'Себе любимой' }[recipient] || 'Дорогой человек';
  const intro = {
    birthday: `С днём рождения, ${to}!`,
    date: `${to}, каждый день с тобой — праздник.`,
    sorry: `${to}, прости меня, пожалуйста.`,
    just: `${to}, просто так — потому что ты важен(а).`,
    corp: `Коллеги, с праздником!`,
    sympathy: `Светлая память...`
  }[occasion] || 'С наилучшими пожеланиями!';
  const outro = {
    tender: 'Пусть эти цветы подарят тебе столько же нежности, сколько ты даришь миру.',
    passion: 'Ты — моё самое яркое чувство.',
    fresh: 'Пусть каждый день будет таким же лёгким, как этот букет.',
    sad: 'Тихие слова поддержки от всего сердца.',
    gratitude: 'Спасибо за всё, что ты делаешь.'
  }[mood] || '';
  return `${intro} ${outro}`;
}