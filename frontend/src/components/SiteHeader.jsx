export default function SiteHeader({ user, onOpenLogin, onLogout, onToggleAdmin }) {
  return (
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-mark">G</span> GAME<span>RENT</span></a>
      <nav>
        <a href="#catalogo">Catálogo</a>
        <a href="#como-funciona">Cómo funciona</a>
        {user ? (
          <>
            <span className="session-user">{user.nombre} · {user.rol === 'ADMINISTRADOR' ? 'Administrador' : 'Cliente'}</span>
            {user.rol === 'ADMINISTRADOR' && <button className="admin-link" onClick={onToggleAdmin}>Administración</button>}
            <button className="login-nav-btn" onClick={onLogout}>Cerrar sesión</button>
          </>
        ) : <button className="login-nav-btn" onClick={onOpenLogin}>Iniciar sesión</button>}
      </nav>
    </header>
  )
}
