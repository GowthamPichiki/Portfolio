import { useState } from "react";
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
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: "" }));
  }

  function validate() {
    const nextErrors = {};
    if (!values.name.trim()) nextErrors.name = "Please enter your name.";
    if (!values.email.trim()) nextErrors.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = "Please enter a valid email address.";
    if (!values.message.trim()) nextErrors.message = "Please enter a message.";
    return nextErrors;
  }

  function submit(event) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setStatus("loading");
    window.setTimeout(() => {
      setStatus("info");
    }, 650);
  }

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
      label: "Location",
      value: contact.location,
      href: "",
    },
  ];

  return (
    <section className="section contact-section page-shell" id="contact" aria-labelledby="contact-title">
      <div className="contact-intro">
        <SectionHeading
          eyebrow="Let’s connect"
          title="Have an Idea? Let's Build Something Great."
          headingId="contact-title"
          description="Open to internships, collaborations and project opportunities. Feel free to connect about work in data analytics or technology."
        />
        <div className="contact-card">
          {contactLinks.map((item) => (
            <ContactLink key={item.label} {...item} />
          ))}
        </div>
      </div>
      <form className="contact-form" onSubmit={submit} noValidate>
        <div className="form-field">
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" name="name" value={values.name} onChange={updateField} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} placeholder="Your name" />
          {errors.name && <span className="form-error" id="name-error">{errors.name}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" value={values.email} onChange={updateField} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} placeholder="you@example.com" />
          {errors.email && <span className="form-error" id="email-error">{errors.email}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" rows="6" value={values.message} onChange={updateField} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} placeholder="Tell me about your project or opportunity" />
          {errors.message && <span className="form-error" id="message-error">{errors.message}</span>}
        </div>
        <button className="button button-primary contact-submit" type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Preparing message..." : "Send Message"} <span aria-hidden="true">↗</span>
        </button>
        {status === "info" && (
          <p className="form-status" role="status">
            Your message is ready, but email delivery is not configured. Connect a form or email service such as EmailJS or Formspree to enable sending.
          </p>
        )}
      </form>
    </section>
  );
}
