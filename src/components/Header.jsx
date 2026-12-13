export default function Header() {
  return (
    <header className="hero" id="home">
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="availability">
            <span className="availability-dot" />
            Open to entry-level opportunities
          </div>
          <p className="hero-eyebrow">HELLO, I’M</p>
          <h1>
            Soumyojit
            <br />
            <span>Dey.</span>
          </h1>
          <p className="hero-subtitle">BCA (Honours) Student <span>|</span> Fresher</p>
          <p className="hero-intro">
            A curious learner ready to turn foundational knowledge into
            meaningful work.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#contact">
              Let’s connect <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="#about">
              Explore my profile <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <div className="hero-art" aria-label="Soumyojit Dey monogram">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="hero-sun" />
          <div className="hero-monogram">
            <span>S</span>
            <span>D</span>
          </div>
          <span className="art-caption">BCA (Hons.) · 2027</span>
          <span className="art-index">01 / 05</span>
        </div>
      </div>
      <a className="scroll-cue" href="#about">
        <span className="scroll-line" />
        Scroll to explore
      </a>
    </header>
  );
}
