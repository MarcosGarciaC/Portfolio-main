import { Link } from 'react-router-dom'
import Intro from '../components/Intro/Intro'
import SectionIntro from '../components/ui/SectionIntro'
import Technology from '../components/ui/Technology'
import PersonalProjects from '../components/ui/PersonalProjects'

export default function Home() {
  return (
    <main id="main-content">
      <Intro />
      <section className="section-padding site-container">
        <SectionIntro title={<>Proyectos que <em>he construido.</em></>} />
        <PersonalProjects />
        <div className="completed-project-more">
          <Link to="/proyectos" className="button button-outline">Ver todos</Link>
        </div>
      </section>
      <Technology />
    </main>
  )
}
