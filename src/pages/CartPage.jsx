import { useCart } from '../contexts/CartContext'
import { useNavigate } from 'react-router-dom'

export default function CartPage() {
  const { items, removeItem, total, clear } = useCart()
  const navigate = useNavigate()

  return (
    <div className="page cart-page">
      <h1>Корзина</h1>
      {items.length === 0 ? (
        <p>Ваша корзина пуста.</p>
      ) : (
        <>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Товар</th>
                <th>Цена</th>
                <th>Кол-во</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it) => (
                <tr key={it.id}>
                  <td>{it.name}</td>
                  <td>{it.price} ₽</td>
                  <td>{it.qty}</td>
                  <td>
                    <button onClick={() => removeItem(it.id)} className="small danger">Удалить</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="cart-summary">
            <h3>Итого: {total} ₽</h3>
            <div className="cart-actions">
              <button onClick={clear} className="secondary">Очистить</button>
              <button onClick={() => navigate('/checkout')} className="primary">Оформить заказ</button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}