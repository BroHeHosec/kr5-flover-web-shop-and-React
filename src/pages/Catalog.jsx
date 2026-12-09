import { useState, useMemo } from 'react';
import { products } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';

export default function Catalog() {
  const [search, setSearch] = useState('');
  const [priceSort, setPriceSort] = useState('default');
  const [qtySort, setQtySort] = useState('default');
  const [type, setType] = useState('all');

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    let list = products.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
      const matchesType = type === 'all' || p.type === type;
      return matchesSearch && matchesType;
    });
    if (priceSort !== 'default') list = [...list].sort((a, b) => priceSort === 'asc' ? a.price - b.price : b.price - a.price);
    else if (qtySort !== 'default') list = [...list].sort((a, b) => qtySort === 'asc' ? a.quantity - b.quantity : b.quantity - a.quantity);
    return list;
  }, [search, priceSort, qtySort, type]);

  return (
    <>
      <section className="catalog-title-section" aria-labelledby="catalog-title">
        <div className="section-title" style={{ marginBottom: 30 }}>
          <h1 id="catalog-title">Наш каталог</h1>
          <p>Свежие цветы и авторские композиции на любой вкус.</p>
        </div>
      </section>

      <section className="catalog-controls" aria-label="Поиск и сортировка">
        <div className="container">
          <label htmlFor="searchInput" className="visually-hidden">Поиск по названию букета</label>
          <input id="searchInput" className="search-input" type="text" placeholder="Поиск по названию (например, 'пионы')..." value={search} onChange={e => setSearch(e.target.value)} />
          <div className="filters">
            <label htmlFor="sortPrice" className="visually-hidden">Сортировка по цене</label>
            <select id="sortPrice" className="filter-select" value={priceSort} onChange={e => { setPriceSort(e.target.value); if (e.target.value !== 'default') setQtySort('default'); }}>
              <option value="default">По умолчанию</option>
              <option value="asc">Сначала дешевле</option>
              <option value="desc">Сначала дороже</option>
            </select>
            <label htmlFor="sortQuantity" className="visually-hidden">Сортировка по количеству</label>
            <select id="sortQuantity" className="filter-select" value={qtySort} onChange={e => { setQtySort(e.target.value); if (e.target.value !== 'default') setPriceSort('default'); }}>
              <option value="default">По количеству</option>
              <option value="asc">Меньше цветов</option>
              <option value="desc">Больше цветов</option>
            </select>
            <label htmlFor="sortType" className="visually-hidden">Фильтр по типу цветка</label>
            <select id="sortType" className="filter-select" value={type} onChange={e => setType(e.target.value)}>
              <option value="all">Все цветы</option>
              <option value="roses">Розы</option>
              <option value="peonies">Пионы</option>
              <option value="tulips">Тюльпаны</option>
              <option value="mix">Миксы</option>
            </select>
          </div>
        </div>
      </section>

      <section className="catalog-section" aria-label="Список товаров">
        {filtered.length === 0 ? (
          <p style={{ textAlign: 'center', padding: 40, color: '#777' }}>Ничего не найдено. Попробуйте изменить фильтры.</p>
        ) : (
          <div className="catalog-grid">
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>
    </>
  );
}