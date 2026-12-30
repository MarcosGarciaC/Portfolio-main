import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { navigation } from '../../data/site'
import './navbar.css'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 18)
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <header className={`nav-bar ${scrolled ? 'nav-scrolled' : ''}`}>
      <Link to="/" className="brand-lockup" aria-label="Marcos García, ir al inicio">
        <strong style={{ fontSize: 20 }}>Marcos García</strong>
      </Link>

      <nav className={`nav-center ${menuOpen ? 'nav-open' : ''}`} aria-label="Navegación principal" id="primary-navigation">
        {navigation.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            <span className="pill-span">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="nav-actions">
        <Link to="/contacto" className="nav-contact" aria-label="Contactar">
          <span>Contactar</span>
        </Link>
        <button
          type="button"
          className="nav-toggle"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
