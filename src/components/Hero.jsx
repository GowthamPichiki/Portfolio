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

      <div className="portrait-wrap">
        <div className="portrait-frame">
          {profile.image ? (
            <img className="portrait-image" src={profile.image} alt={profile.name} />
          ) : (
            <div
              className="portrait-art"
              role="img"
              aria-label="Placeholder for your profile photo"
            >
              <span className="portrait-sun" />
              <span className="portrait-figure">
                <span className="portrait-head" />
                <span className="portrait-shoulders" />
              </span>
              <span className="portrait-caption">YOUR PHOTO</span>
            </div>
          )}
        </div>
        <span className="portrait-note">Replace with your photograph</span>
        <span className="portrait-index" aria-hidden="true">
          01 / INTRO
        </span>
      </div>
    </section>
  );
}
