import { Link } from 'react-router-dom'
import Balatro from '../../assets/Balatro/Balatro.jsx'
import './Intro.css'

export default function Intro() {
  return (
    <section className="intro-box" aria-labelledby="home-hero-title">
      <div className="intro-background" aria-hidden="true">
        <Balatro
          spinRotation={-2}
          spinSpeed={5.5}
          color1="#de4c4c"
          color2="#6c2525"
          color3="#070607"
          contrast={3.5}
          lighting={0.33}
          spinAmount={0.25}
          pixelFilter={700}
          mouseInteraction={false}
        />
      </div>
      <div className="intro-overlay" />

      <div className="intro-content site-container">
        <div className="intro-info__card">
          <h1 id="home-hero-title" className="heading">
            Marcos García
            <br />
            <em>desarrollador web</em><span className="hero-fullstop">.</span>
          </h1>

          <p className="hero-description">
            Estudiante de Ingeniería de Sistemas en la UNI. Construyo aplicaciones web con React, JavaScript, Node.js y Supabase, en Managua, Nicaragua.
          </p>

          <div className="intro-cta">
            <Link to="/proyectos" className="button button-primary">Ver mis proyectos</Link>
            <a href="/CV-Marcos-Garcia.pdf" className="button button-outline" download>Descargar CV</a>
          </div>
        </div>
      </div>
    </section>
  )
}
