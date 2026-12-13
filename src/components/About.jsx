export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-heading">
        <span className="section-number">01</span>
        <p className="section-kicker">A LITTLE ABOUT ME</p>
      </div>
      <div className="about-content">
        <h2>
          Building a foundation.
          <br />
          <span>Ready for what’s next.</span>
        </h2>
        <div className="about-copy">
          <p>
            Motivated BCA (Honours) student seeking an entry-level opportunity
            to apply foundational computer knowledge, learn new skills and
            contribute with a positive, responsible approach. Eager to grow
            professionally across suitable roles and work environments.
          </p>
          <a className="underlined-link" href="#contact">
            Let’s start a conversation <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className="about-note">
        <span className="note-star" aria-hidden="true">✳</span>
        <p>
          Grounded in learning.
          <br />
          Guided by a positive approach.
        </p>
      </div>
    </section>
  );
}
