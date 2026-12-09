export const products = [
  { id: 1, title: 'Нежность', price: 3500, quantity: 15, type: 'peonies', img: '/img/15 пионов.jpg', desc: '15 пионовидных роз в пастельной упаковке.' },
  { id: 2, title: 'Классика', price: 4200, quantity: 25, type: 'roses', img: '/img/25 роз.jpg', desc: '25 красных роз премиум-класса с зеленью.' },
  { id: 3, title: 'Весеннее утро', price: 2100, quantity: 35, type: 'tulips', img: '/img/35 тюльпанов.jpeg', desc: 'Микс из 35 разноцветных тюльпанов.' },
  { id: 4, title: 'Розовый закат', price: 4800, quantity: 51, type: 'roses', img: '/img/51 роза в стильной шляпной коробке.jpeg', desc: '51 роза в стильной шляпной коробке.' },
  { id: 5, title: 'Белое облако', price: 5600, quantity: 20, type: 'peonies', img: '/img/20 белоснежных пионов.jpeg', desc: '20 белоснежных пионов.' },
  { id: 6, title: 'Солнечный день', price: 1800, quantity: 25, type: 'tulips', img: '/img/25 желтых тюльпанов.jpeg', desc: '25 желтых тюльпанов.' },
  { id: 7, title: 'Микс Нежность', price: 3900, quantity: 25, type: 'mix', img: '/img/Пионы и тюльпаны в пастельных тонах.jpeg', desc: 'Пионы и тюльпаны в пастельных тонах.' },
  { id: 8, title: 'Красное сердце', price: 6500, quantity: 101, type: 'roses', img: '/img/101 роза в большой коробке.jpeg', desc: '101 роза в большой коробке.' },
  { id: 9, title: 'Пудровый рассвет', price: 3200, quantity: 11, type: 'peonies', img: '/img/11 нежных пионов.jpg', desc: '11 нежных пионов.' },
  { id: 10, title: 'Весенний ветер', price: 2500, quantity: 45, type: 'tulips', img: '/img/45 белых тюльпанов.jpg', desc: '45 белых тюльпанов.' }
];

export function formatPrice(v) {
  if (typeof v !== 'number' || Number.isNaN(v)) return '—';
  return v.toLocaleString('ru-RU') + ' ₽';
}

export const deliveryFreeFrom = 5000;