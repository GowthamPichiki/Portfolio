import { SectionHeading } from "./SectionHeading";

export function Education({ entries }) {
  return (
    <section className="section page-shell" id="education" aria-labelledby="education-title">
      <SectionHeading eyebrow="Learning and growth" title="Education" headingId="education-title" />
      <div className="education-grid">
        {entries.map((entry) => (
          <article className="education-card" key={entry.id}>
            <span className="education-symbol" aria-hidden="true">
              ✳
            </span>
            <div className="education-period">{entry.duration}</div>
            <h3>{entry.degree}</h3>
            <p className="entry-organization">{entry.institution}</p>
            <p>{entry.specialization}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
