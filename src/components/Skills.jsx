import { SectionHeading } from "./SectionHeading";

export function Skills({ categories }) {
  return (
    <section className="section section-tinted" id="skills" aria-labelledby="skills-title">
      <div className="page-shell">
        <SectionHeading
          eyebrow="What I work with"
          title="Technical skills"
          headingId="skills-title"
          description="Add the tools and technologies you use to each category."
        />
        <div className="skills-grid">
          {categories.map((category) => (
            <article className="skill-card" key={category.name}>
              <div className="card-index">{category.number}</div>
              <h3>{category.name}</h3>
              {category.items.length > 0 ? (
                <ul className="skill-list">
                  {category.items.map((item) => {
                    const name = typeof item === "string" ? item : item.name;
                    const icon = typeof item === "string" ? null : item.icon;
                    return (
                      <li key={name}>
                        {icon && <img className="skill-icon" src={icon} alt="" loading="lazy" />}
                        <span>{name}</span>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="empty-hint">Add your {category.name.toLowerCase()} here.</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
