import { useMemo, useState } from 'react'
import GameCard from './GameCard'

export default function Catalog({ games, platforms, copies, onRent }) {
  const [search, setSearch] = useState('')
  const [selectedPlatform, setSelectedPlatform] = useState('Todas')

  const filteredGames = useMemo(
    () =>
      games.filter((game) => {
        const matchesTitle = (game.titulo || '')
          .toLowerCase()
          .includes(search.toLowerCase())
        const matchesPlatform =
          selectedPlatform === 'Todas' ||
          game.plataforma?.nombre === selectedPlatform

        return matchesTitle && matchesPlatform
      }),
    [games, search, selectedPlatform],
  )

  const countAvailable = (gameId) =>
    copies.filter(
      (copy) =>
        copy.videojuego?.id === gameId && copy.estado === 'DISPONIBLE',
    ).length

  return (
    <section id="catalogo" className="catalog section-wrap">
      <div className="section-heading">
        <div>
          <p className="eyebrow">ENCUENTRA TU PRÓXIMA PARTIDA</p>
          <h2>Catálogo <em>destacado</em></h2>
        </div>
        <span className="count">
          {filteredGames.length.toString().padStart(2, '0')} JUEGOS
        </span>
      </div>

      <div className="filters">
        <input
          aria-label="Buscar videojuego"
          placeholder="Buscar por título..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select
          value={selectedPlatform}
          onChange={(event) => setSelectedPlatform(event.target.value)}
        >
          <option>Todas</option>
          {platforms.map((platform) => (
            <option key={platform.id}>{platform.nombre}</option>
          ))}
        </select>
      </div>

      <div className="game-grid">
        {filteredGames.map((game, index) => (
          <GameCard
            key={game.id}
            game={game}
            index={index}
            available={countAvailable(game.id)}
            onRent={onRent}
          />
        ))}
      </div>

      {filteredGames.length === 0 && (
        <p className="empty">No se encontraron videojuegos con esos filtros.</p>
      )}
    </section>
  )
}
