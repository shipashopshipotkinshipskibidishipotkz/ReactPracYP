import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiGetMyOrders, apiUpdateProfile } from '../api/shop'
import { apiChangePassword } from '../api/auth' 

export default function Dashboard() {
  const navigate = useNavigate()
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('current_user')))
  const [orders, setOrders] = useState([])
  const [isEditingProfile, setIsEditingProfile] = useState(false)
  const [isEditingPassword, setIsEditingPassword] = useState(false)
  
  const [profileData, setProfileData] = useState({
      userName: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || ''
  })

  const [passData, setPassData] = useState({
      oldPassword: '',
      newPassword: '',
      confirmPassword: ''
  })

  useEffect(() => {
    if (!user) { 
        navigate('/login')
        return 
    }
    apiGetMyOrders(user.userId).then(setOrders).catch(console.error)
  }, [user, navigate])

  const handleLogout = () => {
    localStorage.removeItem('current_user')
    localStorage.removeItem('cart')
    navigate('/login')
  }

  const handleSaveProfile = async (e) => {
    e.preventDefault()
    try {
        await apiUpdateProfile(user.userId, profileData)
        const newUser = { ...user, name: profileData.userName, email: profileData.email, phone: profileData.phone }
        localStorage.setItem('current_user', JSON.stringify(newUser))
        setUser(newUser)
        setIsEditingProfile(false)
        alert("Профиль обновлен")
    } catch (e) {
        alert(e.message)
    }
  }

  const handleChangePassword = async (e) => {
    e.preventDefault()
    if (passData.newPassword !== passData.confirmPassword) {
        alert("Новые пароли не совпадают!")
        return
    }
    if (passData.newPassword.length < 4) {
        alert("Пароль слишком короткий")
        return
    }

    try {
        await apiChangePassword({
            userId: user.userId,
            oldPassword: passData.oldPassword,
            newPassword: passData.newPassword
        })
        alert("Пароль успешно изменен")
        setIsEditingPassword(false)
        setPassData({ oldPassword: '', newPassword: '', confirmPassword: '' })
    } catch (e) {
        alert(e.message)
    }
  }

  if (!user) return null

  return (
    <div className="page dashboard">
      <div className="dashboard-header">
        <h1>Личный кабинет: {user.name}</h1>
        <button onClick={handleLogout} className="danger">Выйти</button>
      </div>

      <div className="dashboard-section">
        <h2>Мои данные</h2>
        {!isEditingProfile ? (
            <div>
                <p><strong>Имя:</strong> {user.name}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Телефон:</strong> {user.phone || 'Не указан'}</p>
                <button onClick={() => setIsEditingProfile(true)} className="small">Редактировать профиль</button>
            </div>
        ) : (
            <form onSubmit={handleSaveProfile} className="form">
                <input value={profileData.userName} onChange={e => setProfileData({...profileData, userName: e.target.value})} placeholder="Имя" required />
                <input value={profileData.email} onChange={e => setProfileData({...profileData, email: e.target.value})} placeholder="Email" required />
                <input value={profileData.phone} onChange={e => setProfileData({...profileData, phone: e.target.value})} placeholder="Телефон" />
                <div className="form-actions">
                    <button type="submit">Сохранить</button>
                    <button type="button" onClick={() => setIsEditingProfile(false)} className="secondary">Отмена</button>
                </div>
            </form>
        )}
        
        <div style={{marginTop: '20px'}}>
        {!isEditingPassword ? (
            <button onClick={() => setIsEditingPassword(true)} className="small secondary">Сменить пароль</button>
        ) : (
            <form onSubmit={handleChangePassword} className="form">
                <label>Текущий пароль
                    <input type="password" value={passData.oldPassword} onChange={e => setPassData({...passData, oldPassword: e.target.value})} required />
                </label>
                <label>Новый пароль
                    <input type="password" value={passData.newPassword} onChange={e => setPassData({...passData, newPassword: e.target.value})} required />
                </label>
                <label>Повторите новый пароль
                    <input type="password" value={passData.confirmPassword} onChange={e => setPassData({...passData, confirmPassword: e.target.value})} required />
                </label>
                
                <div className="form-actions">
                    <button type="submit">Обновить пароль</button>
                    <button type="button" onClick={() => setIsEditingPassword(false)} className="secondary">Отмена</button>
                </div>
            </form>
        )}
        </div>
      </div>

      <div className="dashboard-section">
        <h2>История заказов</h2>
        {orders.length === 0 ? <p>У вас пока нет заказов.</p> : (
            <table className="orders-table">
                <thead>
                    <tr>
                        <th>Номер</th>
                        <th>Дата</th>
                        <th>Статус</th>
                        <th>Сумма</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map(o => (
                        <tr key={o.orderId}>
                            <td>#{o.orderId}</td>
                            <td>{new Date(o.orderDate).toLocaleString()}</td>
                            <td>{o.statys}</td>
                            <td>{o.totalAmount} ₽</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        )}
      </div>
    </div>
  )
}