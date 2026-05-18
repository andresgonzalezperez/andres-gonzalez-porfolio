import { Link } from "react-router-dom"

function ProjectCard({ title, description, image, url }) {
  const projectId = title.toLowerCase().replaceAll(" ", "-")

  return (
    <div className="project-card">

      {/* Image */}
      <Link to={`/projects/${projectId}`}>
        <img src={image} alt={title} className="project-media" />
      </Link>
      {/* Info */}
      <h3>{title}</h3>
      <p>{description}</p>

      {/* See more button */}
      <Link className="project-link" to={`/projects/${projectId}`}>
        See more
      </Link>
    </div>
  )
}

export default ProjectCard

