import SectionIntro from '../components/ui/SectionIntro'
import photo from '../assets/MyPhoto.jpg'
import { education, courses } from '../data/site'

export default function About() {
  return (
    <main id="main-content">
      <section className="page-hero site-container">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="page-hero-info">
          <h1>Aprendo construyendo. <em>Crezco en equipo.</em></h1>
          <p>Soy estudiante de Ingeniería de Sistemas con experiencia académica y personal en aplicaciones web, diseño adaptable, integración de APIs y pruebas con Jest. Quiero recibir retroalimentación y crecer como desarrollador web en un equipo colaborativo.</p>
        </div>
        <div className="page-hero-aside">
          <img src={photo} alt="Marcos García" style={{ width: 'min(100%, 280px)', borderRadius: 24 }} />
        </div>
      </section>

      <section className="section-padding site-container">
        <SectionIntro title={<>Formación y <em>logros.</em></>} />
        <div className="step-grid">
          {education.map((item) => (
            <div className="step-card" key={item.title}>
              <span className="step-number">{item.number}</span>
              <div><h3>{item.title}</h3><p>{item.text}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-padding site-container">
        <SectionIntro title={<>Cursos y <em>certificados.</em></>} />
        <div className="values-grid">
          {courses.map((course) => (
            <article className="value-card" key={course.title}>
              <h3>{course.title}</h3>
              <p>{course.by}</p>
              {course.url && <a className="text-link" href={course.url} target="_blank" rel="noopener noreferrer">Ver certificado</a>}
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
