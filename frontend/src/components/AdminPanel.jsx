import GameForm from './GameForm'
import StockTable from './StockTable'
import PaymentPanel from './PaymentPanel'
import UserPanel from './UserPanel'

export default function AdminPanel({
  games,
  copies,
  rentals,
  payments,
  users,
  platforms,
  categories,
  onRefresh,
  onMessage,
}) {
  const activeCopies = copies.filter((copy) => copy.estado !== 'BAJA')
  const available = copies.filter((copy) => copy.estado === 'DISPONIBLE').length
  const rented = copies.filter((copy) => copy.estado === 'ALQUILADA').length

  return (
    <section className="admin-panel section-wrap">
      <div className="section-heading">
        <div>
          <p className="eyebrow">GESTIÓN DEL SISTEMA</p>
          <h2>Administración</h2>
        </div>
      </div>

      <div className="admin-stats">
        <div>
          <small>Videojuegos</small>
          <strong>{games.length}</strong>
        </div>
        <div>
          <small>Copias en inventario</small>
          <strong>{activeCopies.length}</strong>
        </div>
        <div>
          <small>Disponibles</small>
          <strong>{available}</strong>
        </div>
        <div>
          <small>Alquiladas</small>
          <strong>{rented}</strong>
        </div>
        <div>
          <small>Alquileres registrados</small>
          <strong>{rentals.length}</strong>
        </div>
      </div>

      <GameForm
        games={games}
        platforms={platforms}
        categories={categories}
        onCreated={async (message) => {
          await onRefresh()
          onMessage(message)
        }}
        onMessage={onMessage}
      />

      <section className="admin-subsection stock-section">
        <div className="admin-subheading">
          <div>
            <p className="eyebrow">INVENTARIO</p>
            <h3>Control de stock</h3>
          </div>
          <p>Consulta y ajusta la cantidad de copias por videojuego.</p>
        </div>

        <StockTable
          games={games}
          copies={copies}
          onUpdated={onRefresh}
          onMessage={onMessage}
        />
      </section>

      <UserPanel users={users} onRefresh={onRefresh} onMessage={onMessage} />

      <PaymentPanel
        payments={payments}
        rentals={rentals}
        onRefresh={onRefresh}
        onMessage={onMessage}
      />
    </section>
  )
}
