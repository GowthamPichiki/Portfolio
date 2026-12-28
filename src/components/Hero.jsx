import { lazy, Suspense } from "react";

const HeroScene = lazy(() =>
  import("./HeroScene").then((module) => ({ default: module.HeroScene })),
);

export function Hero({ profile }) {
  return (
    <section className="hero-section page-shell" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="status-dot" aria-hidden="true" />
          {profile.availability}
        </p>
        <h1 id="hero-title">
          Hello, I’m <span className="text-accent">{profile.name}</span>
        </h1>
        <p className="hero-role">{profile.title}</p>
        <p className="hero-intro">{profile.introduction}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            View projects <span aria-hidden="true">↗</span>
          </a>
          <a className="button button-secondary" href="#contact">
            Contact me
          </a>
        </div>
        <a className="scroll-cue" href="#about">
          <span className="scroll-line" aria-hidden="true" />
          Scroll to explore
        </a>
      </div>

      <div className="hero-visual">
        <div className="hero-canvas" role="img" aria-label="An interactive three-dimensional scene">
          <Suspense fallback={<span className="hero-canvas-fallback" />}>
            <HeroScene />
          </Suspense>
        </div>
        <span className="hero-visual-index" aria-hidden="true">
          01 / DIGITAL SPACE
        </span>
        {profile.image && (
          <div className="hero-image-tile">
            <img src={profile.image} alt={profile.name} />
          </div>
        )}
        <div className="hero-visual-card">
          <span className="hero-visual-dot" aria-hidden="true" />
          <div className="hero-visual-copy">
            <strong>{profile.name}</strong>
            <span>{profile.title}</span>
          </div>
          <span className="hero-visual-meta">PORTFOLIO / 2026</span>
        </div>
      </div>
    </section>
  );
}
