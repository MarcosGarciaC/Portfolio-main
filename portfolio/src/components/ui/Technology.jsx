import { stack, moreSkills } from '../../data/site'
import SectionIntro from './SectionIntro'
import BrandIcon from './BrandIcon'

export default function Technology({ compact = false }) {
  return (
    <section className={`technology section-padding ${compact ? 'technology-compact' : ''}`} aria-labelledby="technology-title">
      <div className="site-container">
        <SectionIntro
          title={<span id="technology-title">Con qué <em>trabajo.</em></span>}
          description="Tecnologías que uso en mis proyectos académicos y personales."
        />

        <div className="tech-grid">
          {stack.map((tool) => (
            <div className="tech-card" key={tool.name}>
              <span className={`tech-mark tech-mark-${tool.icon}`} aria-hidden="true">
                <BrandIcon type={tool.icon} />
              </span>
              <div>
                <h3>{tool.name}</h3>
                <p>{tool.type}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="values-grid" style={{ marginTop: 32 }}>
          {moreSkills.map((item) => (
            <article className="value-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
