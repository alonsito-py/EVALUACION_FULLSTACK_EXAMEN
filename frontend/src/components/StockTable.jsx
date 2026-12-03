import { useMemo, useState } from 'react'
import api from '../services/api'

export default function StockTable({ games, copies, onUpdated, onMessage }) {
  const [quantities, setQuantities] = useState({})
  const [savingId, setSavingId] = useState(null)

  const stockRows = useMemo(
    () =>
      games.map((game) => {
        const gameCopies = copies.filter(
          (copy) => copy.videojuego?.id === game.id,
        )

        return {
          game,
          total: gameCopies.filter((copy) => copy.estado !== 'BAJA').length,
          available: gameCopies.filter(
            (copy) => copy.estado === 'DISPONIBLE',
          ).length,
          rented: gameCopies.filter(
            (copy) => copy.estado === 'ALQUILADA',
          ).length,
          maintenance: gameCopies.filter(
            (copy) => copy.estado === 'MANTENCION',
          ).length,
          retired: gameCopies.filter((copy) => copy.estado === 'BAJA').length,
          copies: gameCopies,
        }
      }),
    [games, copies],
  )

  const changeStock = async (row) => {
    const desiredTotal = Number(quantities[row.game.id] ?? row.total)

    if (!Number.isInteger(desiredTotal) || desiredTotal < 0 || desiredTotal > 500) {
      onMessage('El stock debe ser un número entero entre 0 y 500.')
      return
    }

    if (desiredTotal < row.rented + row.maintenance) {
      onMessage(
        `No puedes dejar el stock en ${desiredTotal}: hay ${row.rented} copia(s) alquilada(s) y ${row.maintenance} en mantención.`,
      )
      return
    }

    const difference = desiredTotal - row.total
    if (difference === 0) {
      onMessage('El stock ya tiene esa cantidad.')
      return
    }

    setSavingId(row.game.id)

    try {
      if (difference > 0) {
        const lastNumber = Date.now()
        for (let index = 0; index < difference; index += 1) {
          await api.post('/copias', {
            codigoInventario: `GR-${row.game.id}-${lastNumber}-${index + 1}`,
            videojuego: { id: row.game.id },
            estado: 'DISPONIBLE',
          })
        }
      } else {
        const copiesToRetire = row.copies
          .filter((copy) => copy.estado === 'DISPONIBLE')
          .slice(0, Math.abs(difference))

        for (const copy of copiesToRetire) {
          await api.put(`/copias/${copy.id}`, {
            ...copy,
            estado: 'BAJA',
          })
        }
      }

      setQuantities((current) => ({
        ...current,
        [row.game.id]: desiredTotal,
      }))
      await onUpdated()
      onMessage(`Stock actualizado para ${row.game.titulo}. Nuevo total: ${desiredTotal}.`)
    } catch (error) {
      onMessage(
        error.response?.data?.message ||
          'No se pudo modificar el stock. Comprueba la conexión con el servidor.',
      )
      await onUpdated()
    } finally {
      setSavingId(null)
    }
  }

  if (games.length === 0) {
    return <p className="stock-empty">Todavía no hay videojuegos registrados.</p>
  }

  return (
    <div className="stock-table-wrap">
      <table className="stock-table">
        <thead>
          <tr>
            <th>Videojuego</th>
            <th>Plataforma</th>
            <th>Total</th>
            <th>Disponibles</th>
            <th>Alquiladas</th>
            <th>Mantención</th>
            <th>Retiradas</th>
            <th>Nuevo stock</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {stockRows.map((row) => (
            <tr key={row.game.id}>
              <td>
                <strong>{row.game.titulo}</strong>
                <small>{row.game.categoria?.nombre || 'Sin categoría'}</small>
              </td>
              <td>{row.game.plataforma?.nombre || '—'}</td>
              <td>{row.total}</td>
              <td><span className="stock-pill stock-available">{row.available}</span></td>
              <td><span className="stock-pill stock-rented">{row.rented}</span></td>
              <td><span className="stock-pill stock-maintenance">{row.maintenance}</span></td>
              <td><span className="stock-pill stock-retired">{row.retired}</span></td>
              <td>
                <input
                  className="stock-quantity"
                  type="number"
                  min={row.rented + row.maintenance}
                  max="500"
                  value={quantities[row.game.id] ?? row.total}
                  onChange={(event) =>
                    setQuantities((current) => ({
                      ...current,
                      [row.game.id]: event.target.value,
                    }))
                  }
                  aria-label={`Nuevo stock para ${row.game.titulo}`}
                />
              </td>
              <td>
                <button
                  className="stock-save-btn"
                  disabled={savingId === row.game.id}
                  onClick={() => changeStock(row)}
                >
                  {savingId === row.game.id ? 'Guardando…' : 'Guardar'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="stock-help">
        Al reducir stock, las copias disponibles se marcan como retiradas para
        conservar su historial. Las copias alquiladas o en mantención se conservan.
      </p>
    </div>
  )
}
