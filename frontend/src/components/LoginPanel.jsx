import { useState } from 'react'
import api from '../services/api'

export default function LoginPanel({ onLogin, onClose, onMessage }) {
  const [mode, setMode] = useState('login')
  const [nombre, setNombre] = useState('')
  const [correo, setCorreo] = useState('')
  const [telefono, setTelefono] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (event) => {
    event.preventDefault()
    if (mode === 'register' && password !== confirmPassword) {
      onMessage('Las contraseñas no coinciden.')
      return
    }
    setLoading(true)
    try {
      if (mode === 'register') {
        const response = await api.post('/usuarios/registro', {
          nombre: nombre.trim(),
          correo: correo.trim(),
          telefono: telefono.trim(),
          password,
        })
        onLogin(response.data)
        onMessage(`Cuenta creada correctamente. Bienvenido/a, ${response.data.nombre}.`)
      } else {
        const response = await api.post('/usuarios/login', { correo: correo.trim(), password })
        onLogin(response.data)
        onMessage(`Sesión iniciada como ${response.data.nombre}.`)
      }
      onClose()
    } catch (error) {
      onMessage(error.response?.data?.message || (mode === 'register'
        ? 'No fue posible crear la cuenta. Revisa los datos.'
        : 'Correo o contraseña incorrectos.'))
    } finally {
      setLoading(false)
    }
  }

  const changeMode = (nextMode) => {
    setMode(nextMode)
    setPassword('')
    setConfirmPassword('')
  }

  return (
    <div className="login-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section className="login-card" role="dialog" aria-modal="true" aria-labelledby="login-title">
        <button className="login-close" type="button" onClick={onClose} aria-label="Cerrar">×</button>
        <p className="eyebrow">ACCESO A GAMERENT</p>
        <div className="login-tabs">
          <button type="button" className={mode === 'login' ? 'active' : ''} onClick={() => changeMode('login')}>Iniciar sesión</button>
          <button type="button" className={mode === 'register' ? 'active' : ''} onClick={() => changeMode('register')}>Crear cuenta</button>
        </div>
        <h2 id="login-title">{mode === 'login' ? 'Iniciar sesión' : 'Registrar usuario'}</h2>
        <p className="login-description">
          {mode === 'login'
            ? 'Ingresa con tu cuenta de cliente o administrador.'
            : 'Crea tu cuenta de GameRent. Los registros nuevos tendrán el rol de cliente.'}
        </p>
        <form onSubmit={submit} className="login-form">
          {mode === 'register' && <>
            <label>Nombre completo
              <input type="text" value={nombre} onChange={(event) => setNombre(event.target.value)} placeholder="Tu nombre" required maxLength={120} autoComplete="name" />
            </label>
            <label>Teléfono (opcional)
              <input type="tel" value={telefono} onChange={(event) => setTelefono(event.target.value)} placeholder="+56 9 1234 5678" maxLength={20} autoComplete="tel" />
            </label>
          </>}
          <label>Correo electrónico
            <input type="email" value={correo} onChange={(event) => setCorreo(event.target.value)} placeholder="tu@correo.cl" required maxLength={180} autoComplete="email" />
          </label>
          <label>Contraseña
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Mínimo 4 caracteres" required minLength={4} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
          </label>
          {mode === 'register' && <label>Confirmar contraseña
            <input type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Repite tu contraseña" required minLength={4} autoComplete="new-password" />
          </label>}
          <button className="login-submit" type="submit" disabled={loading}>
            {loading ? 'Procesando…' : mode === 'login' ? 'Ingresar' : 'Crear cuenta'}
          </button>
        </form>
        <p className="login-footnote">
          {mode === 'login'
            ? 'El acceso y los permisos dependen del rol asignado a tu cuenta.'
            : 'Tus datos se guardarán en la base de datos de GameRent.'}
        </p>
      </section>
    </div>
  )
}
