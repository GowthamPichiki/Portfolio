import { SectionHeading } from "./SectionHeading";

export function Experience({ entries }) {
  return (
    <section
      className="section section-tinted"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="page-shell">
        <SectionHeading
          eyebrow="Where I’ve been"
          title="Experience"
          headingId="experience-title"
        />
        <div className="timeline">
          {entries.map((entry) => (
            <article className="timeline-entry" key={entry.id}>
              <div className="timeline-marker" aria-hidden="true" />
              <div className="timeline-meta">
                <span>{entry.duration}</span>
                <span>{entry.location}</span>
              </div>
              <div className="timeline-card">
                <h3>{entry.role}</h3>
                <p className="entry-organization">{entry.organization}</p>
                <p>{entry.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
