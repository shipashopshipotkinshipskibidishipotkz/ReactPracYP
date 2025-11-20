import { useState } from 'react'
import { useCart } from '../contexts/CartContext'
import { useNavigate } from 'react-router-dom'
import Reviews from './Reviews'

export default function ProductCard({ product }) {
  const { items, addItem, removeItem, removeItemOne } = useCart()
  const navigate = useNavigate()
  const [showReviews, setShowReviews] = useState(false)

  const cartId = product.productId
  const cartItem = items.find((i) => i.id === cartId)
  const count = cartItem ? cartItem.qty : 0

  const handleAdd = () => addItem({
    id: product.productId,
    name: product.productName,   
    price: product.price,
    imageUrl: product.imageUrl,
    qty: 1
  })

  const handleRemove = () => {
    if (count === 1) removeItem(cartId)
    else if (count > 1) removeItemOne(cartId)
  }

  return (
    <div className="product-card">
      <img src={product.imageUrl} alt={product.productName} className="product-image" />
      <h3>{product.productName}</h3>
      <p className="desc">{product.descript || "Описание отсутствует"}</p>
      <p className="price">Цена: {product.price} ₽</p>

      <div className="actions">
        {count === 0 ? (
          <button className="add-button" onClick={handleAdd}>В корзину</button>
        ) : (
          <div className="qty-controls">
            <button onClick={handleRemove} className="small">-</button>
            <span>{count}</span>
            <button onClick={handleAdd} className="small">+</button>
          </div>
        )}
      </div>
      
      <button className="link-btn" onClick={() => setShowReviews(!showReviews)}>
        {showReviews ? "Скрыть отзывы" : "Отзывы"}
      </button>

      {showReviews && <Reviews productId={product.productId} />}
    </div>
  )
}