export default function CompletedProjectCard({ project }) {
  return (
    <a
      className="completed-project-card"
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visitar ${project.name} en una nueva pestaña`}
    >
      <div className="completed-project-image">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          decoding="async"
          width="1600"
          height="792"
        />
      </div>
      <div className="completed-project-content">
        <div className="completed-project-top">
          <span className="completed-project-category">{project.category}</span>
          <span className="completed-project-visit">Visitar sitio</span>
        </div>
        <h3>{project.name}</h3>
        <p className="completed-project-description">{project.description}</p>
        <p className="completed-project-note">Proyecto realizado · Presentado con autorización</p>
      </div>
    </a>
  )
}
