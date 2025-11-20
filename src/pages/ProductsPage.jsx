import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../api/products";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProducts()
      .then(data => setProducts(data))
      .catch(err => setError(err.message));
  }, []);

  if (error) return <div className="page error">Ошибка: {error}</div>;
  if (!products.length) return <div className="page">Загрузка...</div>;

  return (
    <div className="page products-page">
      <h1>Каталог товаров</h1>

      <div className="products-container">
        {products.map((p) => (
          <ProductCard key={p.productId || p.id} product={p} />
        ))}
      </div>
    </div>
  );
}