import { formatMoney } from './formatters'

export default function GameCard({ game, index, available, onRent }) {
  return (
    <article className="game-card">
      <div className={`game-cover cover-${index % 4}`}>
        <span>{game.plataforma?.nombre || 'MULTIPLATAFORMA'}</span>
        <div className="cover-title">{game.titulo}</div>
        <small>{game.categoria?.nombre}</small>
      </div>

      <div className="game-info">
        <div>
          <h3>{game.titulo}</h3>
          <p>{game.descripcion}</p>
        </div>

        <div className="game-bottom">
          <div>
            <strong>{formatMoney(game.precioDiario)}</strong>
            <small>/ día</small>
          </div>
          <span className={available > 0 ? 'available' : 'unavailable'}>
            {available > 0 ? `${available} disponible(s)` : 'Sin stock'}
          </span>
        </div>

        <button
          className="rent-btn"
          disabled={available === 0}
          onClick={() => onRent(game)}
        >
          Alquilar por 7 días <span>→</span>
        </button>
      </div>
    </article>
  )
}
