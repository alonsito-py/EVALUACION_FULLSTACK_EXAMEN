import { useMemo, useState } from 'react'
import api from '../services/api'

const money = (value) => new Intl.NumberFormat('es-CL', {
  style: 'currency', currency: 'CLP', maximumFractionDigits: 0,
}).format(Number(value || 0))

const dateTime = (value) => value ? new Date(value).toLocaleString('es-CL') : '—'

export default function PaymentPanel({ payments, rentals, onRefresh, onMessage }) {
  const [rentalId, setRentalId] = useState('')
  const [amount, setAmount] = useState('')
  const [method, setMethod] = useState('TRANSFERENCIA')
  const [status, setStatus] = useState('PENDIENTE')
  const [reference, setReference] = useState('')
  const [saving, setSaving] = useState(false)

  const selectedRental = useMemo(
    () => rentals.find((rental) => String(rental.id) === rentalId),
    [rentals, rentalId],
  )

  const chooseRental = (value) => {
    setRentalId(value)
    const rental = rentals.find((item) => String(item.id) === value)
    setAmount(rental ? String(rental.total ?? '') : '')
  }

  const registerPayment = async (event) => {
    event.preventDefault()
    if (!rentalId || Number(amount) <= 0) {
      onMessage('Selecciona un alquiler e ingresa un monto válido.')
      return
    }
    setSaving(true)
    try {
      await api.post('/pagos', {
        alquiler: { id: Number(rentalId) },
        monto: Number(amount),
        metodo: method,
        estado: status,
        referencia: reference.trim() || null,
      })
      setRentalId('')
      setAmount('')
      setReference('')
      await onRefresh()
      onMessage('Pago registrado correctamente.')
    } catch {
      onMessage('No fue posible registrar el pago. Verifica los datos e inténtalo nuevamente.')
    } finally {
      setSaving(false)
    }
  }

  const updateStatus = async (payment, nextStatus) => {
    try {
      await api.put(`/pagos/${payment.id}`, { ...payment, estado: nextStatus })
      await onRefresh()
      onMessage(`Estado del pago #${payment.id} actualizado.`)
    } catch {
      onMessage('No fue posible actualizar el estado del pago.')
    }
  }

  return (
    <section className="admin-subsection payment-section">
      <div className="admin-subheading">
        <div>
          <p className="eyebrow">FINANZAS</p>
          <h3>Gestión de pagos</h3>
        </div>
        <p>Registra pagos asociados a un alquiler y consulta o actualiza su estado.</p>
      </div>

      <form className="payment-form" onSubmit={registerPayment}>
        <label className="stock-field">
          Alquiler
          <select value={rentalId} onChange={(event) => chooseRental(event.target.value)} required>
            <option value="">Seleccionar alquiler</option>
            {rentals.map((rental) => (
              <option key={rental.id} value={rental.id}>
                #{rental.id} · {rental.usuario?.nombre || `Usuario ${rental.usuario?.id ?? ''}`} · {money(rental.total)}
              </option>
            ))}
          </select>
        </label>
        <label className="stock-field">
          Monto (CLP)
          <input type="number" min="1" step="1" value={amount} onChange={(event) => setAmount(event.target.value)} required />
        </label>
        <label className="stock-field">
          Método
          <select value={method} onChange={(event) => setMethod(event.target.value)}>
            <option value="TARJETA">Tarjeta</option>
            <option value="TRANSFERENCIA">Transferencia</option>
            <option value="EFECTIVO">Efectivo</option>
          </select>
        </label>
        <label className="stock-field">
          Estado inicial
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="PENDIENTE">Pendiente</option>
            <option value="PAGADO">Aprobado / Pagado</option>
            <option value="RECHAZADO">Rechazado</option>
            <option value="REEMBOLSADO">Reembolsado</option>
          </select>
        </label>
        <label className="stock-field">
          Referencia (opcional)
          <input value={reference} onChange={(event) => setReference(event.target.value)} maxLength="100" placeholder="N.º de operación" />
        </label>
        <button className="stock-save-btn" type="submit" disabled={saving || !rentals.length}>
          {saving ? 'Guardando…' : 'Registrar pago'}
        </button>
      </form>
      {selectedRental && <p className="stock-help">Total del alquiler seleccionado: {money(selectedRental.total)}</p>}

      <div className="stock-table-wrap payment-table-wrap">
        <table className="stock-table payment-table">
          <thead>
            <tr><th>ID</th><th>Alquiler</th><th>Monto</th><th>Método</th><th>Fecha</th><th>Referencia</th><th>Estado</th><th>Impacto en stock</th></tr>
          </thead>
          <tbody>
            {payments.map((payment) => (
              <tr key={payment.id}>
                <td>#{payment.id}</td>
                <td>#{payment.alquiler?.id ?? '—'}</td>
                <td>{money(payment.monto)}</td>
                <td>{payment.metodo}</td>
                <td>{dateTime(payment.fechaPago)}</td>
                <td>{payment.referencia || '—'}</td>
                <td>
                  <select className="payment-status" aria-label={`Estado del pago ${payment.id}`} value={payment.estado} onChange={(event) => updateStatus(payment, event.target.value)}>
                    <option value="PENDIENTE">Pendiente</option>
                    <option value="PAGADO">Aprobado / Pagado</option>
                    <option value="RECHAZADO">Rechazado</option>
                    <option value="REEMBOLSADO">Reembolsado</option>
                  </select>
                </td>
                <td>
                  {payment.estado === 'RECHAZADO'
                    ? <span className="stock-pill stock-available">Liberado</span>
                    : payment.estado === 'PAGADO'
                      ? <span className="stock-pill stock-rented">Alquilado</span>
                      : <span className="stock-pill stock-maintenance">Reservado</span>}
                </td>
              </tr>
            ))}
            {!payments.length && <tr><td colSpan="8" className="stock-empty">Todavía no hay pagos registrados.</td></tr>}
          </tbody>
        </table>
      </div>
      <p className="stock-help">
        Sincronización automática: pendiente = copia reservada; aprobado/pagado = copia permanece alquilada;
        rechazado = copia vuelve a disponible y el alquiler se cancela. Reembolsado no libera automáticamente
        la copia porque puede existir una devolución física pendiente. El sistema no procesa cobros bancarios reales.
      </p>
    </section>
  )
}
