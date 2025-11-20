import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiRegister, apiGetRoles } from '../api/auth'

export default function RegistrationPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [roleId, setRoleId] = useState('')
  const [roles, setRoles] = useState([])
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    apiGetRoles().then(setRoles).catch(() => setError("Не удалось загрузить роли"))
  }, [])

  const handleRegister = async (e) => {
    e.preventDefault()

    try {
      await apiRegister({ userName: name, email, password, phone, roleId: Number(roleId) })
      navigate('/login')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="page registration-page">
      <h1>Регистрация</h1>
      <form onSubmit={handleRegister} className="form">
        <label>Имя <input value={name} onChange={e => setName(e.target.value)} required /></label>
        <label>Email <input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label>
        <label>Телефон <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} required /></label>
        <label>Пароль <input type="password" value={password} onChange={e => setPassword(e.target.value)} required /></label>

        <label>
          Роль
          <select value={roleId} onChange={e => setRoleId(e.target.value)} required>
            <option value="">Выберите роль</option>
            {roles.map(r => (
              <option key={r.roleId} value={r.roleId}>{r.roleName}</option>
            ))}
          </select>
        </label>

        {error && <div className="error">{error}</div>}
        <button type="submit">Зарегистрироваться</button>
      </form>
    </div>
  )
}