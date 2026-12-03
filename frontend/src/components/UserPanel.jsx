import { useState } from 'react'
import api from '../services/api'

const emptyForm = { nombre: '', correo: '', password: '', telefono: '', rol: 'CLIENTE' }

export default function UserPanel({ users, onRefresh, onMessage }) {
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [saving, setSaving] = useState(false)

  const change = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  const reset = () => { setForm(emptyForm); setEditingId(null) }

  const submit = async (event) => {
    event.preventDefault()
    if (!form.nombre.trim() || !form.correo.trim() || (!editingId && !form.password.trim())) {
      onMessage('Completa nombre, correo y contraseña para registrar un usuario.')
      return
    }
    setSaving(true)
    try {
      const payload = { ...form, nombre: form.nombre.trim(), correo: form.correo.trim(), telefono: form.telefono.trim() || null }
      if (!payload.password) delete payload.password
      if (editingId) await api.put(`/usuarios/${editingId}`, payload)
      else await api.post('/usuarios', payload)
      reset()
      await onRefresh()
      onMessage(editingId ? 'Usuario actualizado correctamente.' : 'Usuario registrado correctamente.')
    } catch (error) {
      onMessage(error.response?.data?.message || 'No fue posible guardar el usuario. Comprueba que el correo no esté registrado.')
    } finally { setSaving(false) }
  }

  const edit = (user) => {
    setEditingId(user.id)
    setForm({ nombre: user.nombre || '', correo: user.correo || '', password: '', telefono: user.telefono || '', rol: user.rol || 'CLIENTE' })
  }

  const remove = async (user) => {
    if (!window.confirm(`¿Eliminar al usuario ${user.nombre}? Si tiene alquileres asociados, el backend puede impedirlo.`)) return
    try {
      await api.delete(`/usuarios/${user.id}`)
      await onRefresh()
      onMessage(`Usuario ${user.nombre} eliminado.`)
      if (editingId === user.id) reset()
    } catch {
      onMessage('No se pudo eliminar. Es posible que el usuario tenga alquileres asociados; conserva el historial y evita borrar ese registro.')
    }
  }

  return (
    <section className="admin-subsection user-section">
      <div className="admin-subheading">
        <div><p className="eyebrow">CUENTAS</p><h3>Gestión de usuarios</h3></div>
        <p>Registra clientes y administradores, consulta sus datos y administra sus roles.</p>
      </div>

      <form className="payment-form" onSubmit={submit}>
        <label className="stock-field">Nombre<input name="nombre" value={form.nombre} onChange={change} maxLength="120" required /></label>
        <label className="stock-field">Correo electrónico<input name="correo" type="email" value={form.correo} onChange={change} maxLength="180" required /></label>
        <label className="stock-field">Contraseña<input name="password" type="password" value={form.password} onChange={change} minLength="4" placeholder={editingId ? 'Dejar vacío para mantener la actual' : 'Contraseña'} required={!editingId} /></label>
        <label className="stock-field">Teléfono<input name="telefono" value={form.telefono} onChange={change} maxLength="20" /></label>
        <label className="stock-field">Rol<select name="rol" value={form.rol} onChange={change}><option value="CLIENTE">Cliente</option><option value="ADMINISTRADOR">Administrador</option></select></label>
        <div className="user-form-actions">
          <button className="stock-save-btn" type="submit" disabled={saving}>{saving ? 'Guardando…' : editingId ? 'Guardar cambios' : 'Registrar usuario'}</button>
          {editingId && <button className="user-cancel-btn" type="button" onClick={reset}>Cancelar</button>}
        </div>
      </form>

      <div className="stock-table-wrap">
        <table className="stock-table user-table">
          <thead><tr><th>ID</th><th>Nombre</th><th>Correo</th><th>Teléfono</th><th>Rol</th><th>Registro</th><th>Acciones</th></tr></thead>
          <tbody>
            {users.map((user) => <tr key={user.id}>
              <td>#{user.id}</td><td><strong>{user.nombre}</strong></td><td>{user.correo}</td><td>{user.telefono || '—'}</td><td>{user.rol === 'ADMINISTRADOR' ? 'Administrador' : 'Cliente'}</td><td>{user.creadoEn ? new Date(user.creadoEn).toLocaleDateString('es-CL') : '—'}</td>
              <td><div className="user-row-actions"><button type="button" onClick={() => edit(user)}>Editar</button><button type="button" onClick={() => remove(user)}>Eliminar</button></div></td>
            </tr>)}
            {!users.length && <tr><td colSpan="7" className="stock-empty">Todavía no hay usuarios registrados.</td></tr>}
          </tbody>
        </table>
      </div>
      <p className="stock-help">Por seguridad, las contraseñas no se muestran en la tabla. Al editar, deja el campo contraseña vacío para conservar la actual.</p>
    </section>
  )
}
