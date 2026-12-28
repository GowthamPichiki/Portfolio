import { SectionHeading } from "./SectionHeading";
import { Link } from "react-router-dom";

export function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-image">
        {project.image ? (
          <img className="project-photo" src={project.image} alt={`${project.title} preview`} />
        ) : (
          <>
            <span className="image-placeholder-mark" aria-hidden="true">
              ◇
            </span>
            <span className="image-placeholder-label">Project image</span>
          </>
        )}
      </div>
      <div className="project-content">
        <div className="project-heading">
          <h3>{project.title}</h3>
          <span className="project-year">{project.year}</span>
        </div>
        <p>{project.description}</p>
        {project.technologies.length > 0 && (
          <ul className="tag-list" aria-label="Technologies">
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        )}
        <div className="project-links">
          <Link to={`/projects/${project.id}`}>View project <span aria-hidden="true">↗</span></Link>
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer">
              Live demo <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects({ projects }) {
  return (
    <section className="section page-shell" id="projects" aria-labelledby="projects-title">
      <SectionHeading
        eyebrow="Selected work"
        title="Featured projects"
        headingId="projects-title"
        description="A few things I’ve made and the ideas behind them."
      />
      {projects.length > 0 ? (
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="empty-panel">
          <span className="empty-panel-icon" aria-hidden="true">
            +
          </span>
          <div>
            <h3>Your projects will live here</h3>
            <p>
              Add real projects to <code>src/data/portfolioData.js</code> when you’re ready.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
