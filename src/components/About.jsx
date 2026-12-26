import { SectionHeading } from "./SectionHeading";

const fields = [
  ["Background", "background"],
  ["Interests", "interests"],
  ["Looking ahead", "goals"],
];

export function About({ about }) {
  return (
    <section className="section page-shell" id="about" aria-labelledby="about-title">
      <SectionHeading eyebrow="A little about me" title="About me" headingId="about-title" />
      <div className="about-layout">
        <p className="about-lead">{about.introduction}</p>
        <div className="about-details">
          {fields.map(([label, key]) => (
            <div className="about-detail" key={key}>
              <h3>{label}</h3>
              <p>{about[key]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
