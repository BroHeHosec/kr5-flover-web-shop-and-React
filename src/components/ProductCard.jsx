import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../data/products.js';

export default function ProductCard({ product }) {
  const { dispatch } = useCart();
  return (
    <div className="card product-card">
      <img src={product.img} alt={product.title} width="400" height="250" loading="lazy" />
      <div className="card-body">
        <h2>{product.title}</h2>
        <p className="card-desc">{product.desc}</p>
        <div className="card-footer">
          <span className="price">{formatPrice(product.price)}</span>
          <button
            type="button"
            className="btn-card"
            aria-label={`Добавить букет «${product.title}» в корзину`}
            onClick={() => dispatch({ type: 'ADD', item: product })}
          >
            В корзину
          </button>
        </div>
      </div>
    </div>
  );
}