import ProjectPreview from './ProjectPreview'
import { personalProjects } from '../../data/site'

export default function PersonalProjects() {
  return (
    <div className="projects-detail-grid">
      {personalProjects.map((project) => (
        <article key={project.name} className="project-card project-card-detail">
          <ProjectPreview theme={project.theme} />
          <div className="project-meta"><span>{project.category}</span></div>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        </article>
      ))}
    </div>
  )
}
