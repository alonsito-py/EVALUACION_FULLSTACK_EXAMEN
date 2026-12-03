import { useState } from 'react'
import api from '../services/api'

const initialForm = (platforms, categories) => ({
  titulo: '',
  descripcion: '',
  precioDiario: 2500,
  anioLanzamiento: 2025,
  imageKey: 'game-default.jpg',
  stockInicial: 1,
  plataforma: { id: platforms[0]?.id || 1 },
  categoria: { id: categories[0]?.id || 1 },
})

export default function GameForm({
  games,
  platforms,
  categories,
  onCreated,
  onMessage,
}) {
  const [form, setForm] = useState(() => initialForm(platforms, categories))
  const [saving, setSaving] = useState(false)

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const createGame = async (event) => {
    event.preventDefault()

    const title = form.titulo.trim()
    const duplicate = games.some(
      (game) =>
        (game.titulo || '').trim().toLocaleLowerCase() ===
          title.toLocaleLowerCase() &&
        Number(game.plataforma?.id) === Number(form.plataforma.id),
    )

    if (duplicate) {
      onMessage(
        'Ese título ya existe para la plataforma seleccionada. Modifica el stock desde la tabla.',
      )
      return
    }

    setSaving(true)

    try {
      await api.post('/videojuegos', {
        ...form,
        titulo: title,
        precioDiario: Number(form.precioDiario),
        anioLanzamiento: Number(form.anioLanzamiento),
        stockInicial: Number(form.stockInicial),
        plataforma: { id: Number(form.plataforma.id) },
        categoria: { id: Number(form.categoria.id) },
        activo: true,
      })

      setForm(initialForm(platforms, categories))
      await onCreated(
        `Videojuego agregado con ${form.stockInicial} copia(s) disponibles.`,
      )
    } catch (error) {
      onMessage(
        error.response?.data?.message ||
          'No se pudo agregar el videojuego. Comprueba los datos.',
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="admin-subsection">
      <div className="admin-subheading">
        <div>
          <p className="eyebrow">NUEVO REGISTRO</p>
          <h3>Agregar videojuego</h3>
        </div>
        <p>Define los datos del juego y su stock inicial.</p>
      </div>

      <form className="game-form" onSubmit={createGame}>
        <input
          required
          placeholder="Título del videojuego"
          value={form.titulo}
          onChange={(event) => updateField('titulo', event.target.value)}
        />
        <input
          placeholder="Descripción"
          value={form.descripcion}
          onChange={(event) => updateField('descripcion', event.target.value)}
        />
        <input
          type="number"
          min="1"
          required
          placeholder="Precio diario"
          value={form.precioDiario}
          onChange={(event) => updateField('precioDiario', event.target.value)}
        />
        <input
          type="number"
          min="1970"
          max="2035"
          required
          placeholder="Año de lanzamiento"
          value={form.anioLanzamiento}
          onChange={(event) =>
            updateField('anioLanzamiento', event.target.value)
          }
        />

        <label className="stock-field">
          <span>Disponibilidad inicial (copias)</span>
          <input
            type="number"
            min="1"
            max="100"
            required
            value={form.stockInicial}
            onChange={(event) => updateField('stockInicial', event.target.value)}
          />
        </label>

        <select
          required
          value={form.plataforma.id}
          onChange={(event) =>
            updateField('plataforma', { id: event.target.value })
          }
        >
          {platforms.map((platform) => (
            <option key={platform.id} value={platform.id}>
              {platform.nombre}
            </option>
          ))}
        </select>

        <select
          required
          value={form.categoria.id}
          onChange={(event) =>
            updateField('categoria', { id: event.target.value })
          }
        >
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.nombre}
            </option>
          ))}
        </select>

        <button className="primary-btn" disabled={saving || !platforms.length || !categories.length}>
          {saving ? 'Guardando…' : 'Guardar videojuego'}
        </button>
      </form>
    </section>
  )
}
