import { Link } from 'react-router-dom'
import { navigation } from '../../data/site'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-top">
          <Link to="/contacto" className="footer-heading">
            Trabajemos <em>juntos.</em>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="footer-bottom">
          <Link to="/" className="footer-logo">Marcos García</Link>
          <p>Desarrollador web. Fundador de Deveplace.</p>
          <nav aria-label="Navegación del pie de página">
            {navigation.map((item) => (
              <Link to={item.path} key={item.path}>{item.label}</Link>
            ))}
          </nav>
        </div>

        <div className="footer-legal">
          <span>© {new Date().getFullYear()} Marcos García. Todos los derechos reservados.</span>
          <span>Hecho con intención en Nicaragua <span className="red-dot">●</span></span>
        </div>
        <div className="footer-email">
          <a href="mailto:marcos.garciacastillo459@gmail.com">marcos.garciacastillo459@gmail.com</a>
        </div>
      </div>
    </footer>
  )
}
