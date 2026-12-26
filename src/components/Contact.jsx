import { SectionHeading } from "./SectionHeading";

function ContactLink({ label, value, href }) {
  return (
    <div className="contact-link">
      <span>{label}</span>
      {href ? (
        <a href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer">
          {value} <span aria-hidden="true">↗</span>
        </a>
      ) : (
        <p className="contact-placeholder">{value}</p>
      )}
    </div>
  );
}

export function Contact({ contact }) {
  const contactLinks = [
    {
      label: "Email",
      value: contact.email || "[Add your email address]",
      href: contact.email ? `mailto:${contact.email}` : "",
    },
    {
      label: "LinkedIn",
      value: contact.linkedin || "[Add your LinkedIn URL]",
      href: contact.linkedin,
    },
    {
      label: "GitHub",
      value: contact.github || "[Add your GitHub URL]",
      href: contact.github,
    },
    {
      label: "Other",
      value: contact.website || "[Add another link]",
      href: contact.website,
    },
  ];

  return (
    <section className="section contact-section page-shell" id="contact" aria-labelledby="contact-title">
      <div className="contact-intro">
        <SectionHeading
          eyebrow="Let’s connect"
          title="Have a good project in mind?"
          headingId="contact-title"
          description="[Add a short invitation for people to contact you.]"
        />
        <p className="contact-note">Add your real contact details below when you’re ready.</p>
      </div>
      <div className="contact-card">
        {contactLinks.map((item) => (
          <ContactLink key={item.label} {...item} />
        ))}
      </div>
    </section>
  );
}
