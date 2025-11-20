import { NavLink, useNavigate } from 'react-router-dom'
import { useTheme } from '../contexts/ThemeContext'
import { useCart } from '../contexts/CartContext'

export default function Header() {
  const { toggle, theme } = useTheme()
  const { items } = useCart()
  const navigate = useNavigate()

  return (
    <header className="header">
      <nav>
      <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>Каталог</NavLink>
      <NavLink to="/cart" className={({ isActive }) => (isActive ? 'active' : '')}>Корзина</NavLink>
      <NavLink to="/login" className={({ isActive }) => (isActive ? 'active' : '')}>Вход</NavLink>
      <NavLink to="/register" className={({ isActive }) => (isActive ? 'active' : '')}>Регистрация</NavLink>
      <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'active' : '')}>Панель</NavLink>
      </nav>

      <div className="actions">
        <button onClick={toggle} className="small">
          Тема: {theme === 'light' ? 'Светлая' : 'Тёмная'}
        </button>
      </div>
    </header>
  )
}
