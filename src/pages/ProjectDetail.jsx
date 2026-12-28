import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export function ProjectDetail({ projects }) {
  const { projectId } = useParams();
  const project = projects.find((item) => item.id === projectId);
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

  if (!project) {
    return (
      <main className="project-detail page-shell">
        <h1>Project not found</h1>
        <Link className="button button-secondary" to="/#projects">Back to projects</Link>
      </main>
    );
  }

  const sections = [
    ["Problem statement", project.problem],
    ["Objective", project.objective],
    ["My contribution", project.contribution],
    ["Implementation and workflow", project.implementation],
  ];

  return (
    <main className="project-detail page-shell">
      <Link className="back-link" to="/#projects">← Back to projects</Link>
      <header className="project-detail-header">
        <div>
          <p className="eyebrow">Project case study · {project.year}</p>
          <h1>{project.title}</h1>
          <p className="project-detail-overview">{project.overview}</p>
        </div>
        {project.image ? (
          <img src={project.image} alt={`${project.title} preview`} />
        ) : (
          <div className="project-detail-placeholder">Project image placeholder</div>
        )}
      </header>

      <div className="project-detail-grid">
        {sections.map(([title, content]) => (
          <section className="detail-block" key={title}>
            <h2>{title}</h2>
            <p>{content}</p>
          </section>
        ))}
      </div>

      <section className="detail-block">
        <h2>Technologies and tools</h2>
        <ul className="tag-list">
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      </section>

      <section className="detail-block">
        <h2>Important features</h2>
        <ul className="feature-list">
          {project.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
      </section>

      <section className="detail-block">
        <h2>Results and outcomes</h2>
        <p>{project.outcomes}</p>
      </section>

      <section className="detail-gallery">
        <h2>Screenshots and evidence</h2>
        {project.screenshots.length > 0 ? (
          <div className="gallery-grid">
            {project.screenshots.map((shot) => (
              <button type="button" className="gallery-item" key={shot.src} onClick={() => setActiveImage(shot)} aria-label={`View ${shot.alt} larger`}>
                <img src={shot.src} alt={shot.alt} />
              </button>
            ))}
          </div>
        ) : (
          <div className="empty-panel">Actual project screenshots or proof will be added here.</div>
        )}
      </section>

      <div className="project-detail-actions">
        {project.github && <a className="button button-primary" href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
        <Link className="button button-secondary" to="/#projects">Back to projects</Link>
      </div>

      {activeImage && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Project screenshot viewer" onClick={() => setActiveImage(null)}>
          <button type="button" className="lightbox-close" onClick={() => setActiveImage(null)} aria-label="Close image viewer">×</button>
          <img src={activeImage.src} alt={activeImage.alt} onClick={(event) => event.stopPropagation()} />
        </div>
      )}
    </main>
  );
}
