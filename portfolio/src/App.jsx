import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/navbar/navbar'
import Footer from './components/ui/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import './App.css'

const pageMetadata = {
  '/': { title: 'Marcos García | Desarrollador web', description: 'Portafolio de Marcos García, estudiante de Ingeniería de Sistemas en Nicaragua.' },
  '/sobre-mi': { title: 'Sobre mí | Marcos García', description: 'Formación, logros y certificados de Marcos García.' },
  '/proyectos': { title: 'Proyectos | Marcos García', description: 'Proyectos web y académicos de Marcos García.' },
  '/contacto': { title: 'Contacto | Marcos García', description: 'Escribe a Marcos García.' },
}

function RouteEffects() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    const meta = pageMetadata[pathname] || pageMetadata['/']
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', meta.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', meta.description)
  }, [pathname])

  return null
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Saltar al contenido</a>
      <RouteEffects />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre-mi" element={<About />} />
        <Route path="/proyectos" element={<Projects />} />
        <Route path="/contacto" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  )
}
