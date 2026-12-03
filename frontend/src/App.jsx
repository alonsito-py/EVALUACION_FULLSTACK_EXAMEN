import { useCallback, useEffect, useState } from 'react'
import api from './services/api'
import { getLocalDate } from './components/formatters'
import SiteHeader from './components/SiteHeader'
import Hero from './components/Hero'
import Catalog from './components/Catalog'
import HowItWorks from './components/HowItWorks'
import AdminPanel from './components/AdminPanel'
import SiteFooter from './components/SiteFooter'
import Notice from './components/Notice'
import PaymentPanel from './components/PaymentPanel'
import LoginPanel from './components/LoginPanel'

export default function App() {
  const [games, setGames] = useState([])
  const [platforms, setPlatforms] = useState([])
  const [categories, setCategories] = useState([])
  const [copies, setCopies] = useState([])
  const [rentals, setRentals] = useState([])
  const [payments, setPayments] = useState([])
  const [users, setUsers] = useState([])
  const [notice, setNotice] = useState('')
  const [showAdmin, setShowAdmin] = useState(false)
  const [showLogin, setShowLogin] = useState(false)
  const [currentUser, setCurrentUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('gamerent-user')) } catch { return null }
  })

  const loadData = useCallback(async () => {
    try {
      const [gamesResult, platformsResult, categoriesResult, copiesResult, rentalsResult, paymentsResult, usersResult] =
        await Promise.all([
          api.get('/videojuegos'),
          api.get('/plataformas'),
          api.get('/categorias'),
          api.get('/copias'),
          api.get('/alquileres'),
          api.get('/pagos'),
          api.get('/usuarios'),
        ])

      setGames(gamesResult.data)
      setPlatforms(platformsResult.data)
      setCategories(categoriesResult.data)
      setCopies(copiesResult.data)
      setRentals(rentalsResult.data)
      setPayments(paymentsResult.data)
      setUsers(usersResult.data)
    } catch {
      setNotice('No se pudo conectar con el backend. Inicia Spring Boot en el puerto 8080.')
    }
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  const rentGame = async (game) => {
    try {
      const availableCopy = copies.find(
        (copy) =>
          copy.videojuego?.id === game.id && copy.estado === 'DISPONIBLE',
      )

      if (!availableCopy) {
        setNotice('No hay copias disponibles de este videojuego.')
        return
      }

      if (!currentUser) {
        setShowLogin(true)
        setNotice('Inicia sesión para poder alquilar un videojuego.')
        return
      }

      const rentalResult = await api.post('/alquileres', {
        usuario: { id: currentUser.id },
        fechaAlquiler: getLocalDate(),
        fechaDevolucion: getLocalDate(new Date(Date.now() + 7 * 86400000)),
        estado: 'ACTIVO',
        total: Number(game.precioDiario) * 7,
      })

      await api.post('/detalles-alquiler', {
        alquiler: { id: rentalResult.data.id },
        copia: { id: availableCopy.id },
        precioDiario: game.precioDiario,
        dias: 7,
        subtotal: Number(game.precioDiario) * 7,
      })

      await api.put(`/copias/${availableCopy.id}`, {
        ...availableCopy,
        estado: 'ALQUILADA',
      })

      await loadData()
      setNotice(`Alquiler registrado: ${game.titulo}. Plazo: 7 días.`)
    } catch {
      setNotice('No fue posible registrar el alquiler. Verifica los datos e inténtalo nuevamente.')
    }
  }

  return (
    <div className="app-shell">
      <SiteHeader
        user={currentUser}
        onOpenLogin={() => setShowLogin(true)}
        onLogout={() => { setCurrentUser(null); localStorage.removeItem('gamerent-user'); setShowAdmin(false); setNotice('Sesión cerrada.') }}
        onToggleAdmin={() => setShowAdmin((current) => !current)}
      />

      <main>
        <Hero />
        <Notice message={notice} onClose={() => setNotice('')} />
        {showLogin && <LoginPanel onClose={() => setShowLogin(false)} onMessage={setNotice} onLogin={(user) => { setCurrentUser(user); localStorage.setItem('gamerent-user', JSON.stringify(user)); setShowAdmin(user.rol === 'ADMINISTRADOR') }} />}

        <Catalog
          games={games}
          platforms={platforms}
          copies={copies}
          onRent={rentGame}
        />

        <HowItWorks />

        {showAdmin && currentUser?.rol === 'ADMINISTRADOR' && (
          <AdminPanel
            games={games}
            copies={copies}
            rentals={rentals}
            payments={payments}
            users={users}
            platforms={platforms}
            categories={categories}
            onRefresh={loadData}
            onMessage={setNotice}
          />
        )}
      </main>

      <SiteFooter />
    </div>
  )
}
