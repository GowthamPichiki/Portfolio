import { SectionHeading } from "./SectionHeading";

function RecognitionCard({ item, type }) {
  return (
    <article className="recognition-card">
      {item.image ? (
        <img className="certificate-image" src={item.image} alt={`${item.title} certificate`} />
      ) : (
        <span className="recognition-icon" aria-hidden="true">
          {type === "certificate" ? "PDF" : "✦"}
        </span>
      )}
      <div className="recognition-copy">
        <h3>{item.title}</h3>
        <p>{item.organization}</p>
        <span className="recognition-date">{item.date}</span>
        {item.link && (
          <a className="text-link" href={item.link} target="_blank" rel="noreferrer">
            View certificate <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  );
}

function RecognitionGroup({ title, items, emptyMessage, type }) {
  return (
    <div className="recognition-group">
      <h3 className="subsection-title">{title}</h3>
      {items.length > 0 ? (
        <div className="recognition-list">
          {items.map((item) => (
            <RecognitionCard item={item} type={type} key={item.id} />
          ))}
        </div>
      ) : (
        <div className="recognition-empty">{emptyMessage}</div>
      )}
    </div>
  );
}

export function Certifications({ certifications, achievements }) {
  return (
    <section
      className="section section-tinted"
      id="certifications"
      aria-labelledby="certifications-title"
    >
      <div className="page-shell">
        <SectionHeading
          eyebrow="Milestones"
          title="Certifications & achievements"
          headingId="certifications-title"
        />
        <div className="recognition-columns">
          <RecognitionGroup
            title="Certifications"
            items={certifications}
            type="certificate"
            emptyMessage="Add certificates you have earned here."
          />
          <RecognitionGroup
            title="Achievements"
            items={achievements}
            type="achievement"
            emptyMessage="Add your achievements here."
          />
        </div>
      </div>
    </section>
  );
}
