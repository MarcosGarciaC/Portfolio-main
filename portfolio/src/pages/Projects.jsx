import PersonalProjects from '../components/ui/PersonalProjects'
import CompletedProjectCard from '../components/ui/CompletedProjectCard'
import SectionIntro from '../components/ui/SectionIntro'
import { completedProjects } from '../data/site'

export default function Projects() {
  return (
    <main id="main-content">
      <section className="page-hero site-container project-hero">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="page-hero-info">
          <h1>Mis <em>proyectos.</em></h1>
          <p>Aplicaciones personales y académicas, y sitios realizados con Deveplace, mi empresa.</p>
          <a className="button button-primary" href="https://github.com/MarcosGarciaC" target="_blank" rel="noopener noreferrer">Ver mi GitHub</a>
        </div>
      </section>

      <section className="section-padding site-container">
        <SectionIntro title={<>Personales y <em>académicos.</em></>} />
        <PersonalProjects />
      </section>

      <section className="section-padding site-container" aria-labelledby="completed-projects-heading">
        <SectionIntro
          title={<span id="completed-projects-heading">Con <em>Deveplace.</em></span>}
          description="Sitios publicados por mi empresa. Entra a cada uno para conocer el resultado."
        />
        <div className="completed-project-grid">
          {completedProjects.map((project) => (
            <CompletedProjectCard key={project.url} project={project} />
          ))}
        </div>
      </section>

    </main>
  )
}
