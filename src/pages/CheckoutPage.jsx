import { useState } from 'react'
import { useCart } from '../contexts/CartContext'
import { useNavigate } from 'react-router-dom'
import { apiCheckout } from '../api/shop'

export default function CheckoutPage() {
  const { items, total, clear } = useCart()
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('current_user'))

  const [address, setAddress] = useState('Магазин Центральный')
  const [date, setDate] = useState('')
  const [error, setError] = useState('')

  if (!user) return <div className="page">Пожалуйста, <button onClick={() => navigate('/login')} className="link-btn">войдите</button> для оформления заказа.</div>
  if (items.length === 0) return <div className="page">Ваша корзина пуста.</div>

  const handleSubmit = async (e) => {
    e.preventDefault()

    const selectedDate = new Date(date)
    const now = new Date()
    now.setHours(0,0,0,0) 
    if (selectedDate < now) {
        setError("Дата доставки не может быть в прошлом")
        return
    }

    try {
        await apiCheckout({
            userId: user.userId,
            deliveryAddress: address,
            deliveryDate: date,
            items: items.map(i => ({ productId: i.id, quantity: i.qty, price: i.price }))
        })
        
        clear() 
        navigate('/dashboard') 
    } catch (err) {
        setError(err.message)
    }
  }

  return (
    <div className="page checkout-page">
      <h1>Оформление заказа</h1>
      <div className="order-summary">
        <p>Всего товаров: {items.reduce((a,c) => a + c.qty, 0)}</p>
        <p><strong>Итого к оплате: {total} ₽</strong></p>
      </div>
      
      <form onSubmit={handleSubmit} className="form">
        <label>Пункт выдачи (магазин)
            <select value={address} onChange={e => setAddress(e.target.value)}>
                <option>Магазин Центральный (ул. Ленина 1)</option>
                <option>Ларек у Вокзала (пл. Вокзальная 5)</option>
                <option>Фруктовый Рай (ул. Садовая 10)</option>
            </select>
        </label>

        <label>Дата получения
            <input type="date" value={date} onChange={e => setDate(e.target.value)} required />
        </label>

        {error && <div className="error">{error}</div>}
        <button type="submit">Подтвердить и заказать</button>
      </form>
    </div>
  )
}