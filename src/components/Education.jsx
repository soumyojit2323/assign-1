const education = [
  {
    degree: "BCA (Honours)",
    institution: "Techno India University",
    year: "2027",
    result: "74.6%",
  },
  {
    degree: "Higher Secondary",
    institution: "Arambagh High School",
    year: "2023",
    result: "71.6%",
  },
  {
    degree: "Madhyamik",
    institution: "Arambagh High School",
    year: "2021",
    result: "79.28%",
  },
];

export default function Education() {
  return (
    <section className="section education-section" id="education">
      <div className="section-heading">
        <span className="section-number">02</span>
        <p className="section-kicker">THE LEARNING SO FAR</p>
      </div>
      <div className="section-title-row">
        <h2>Education<span className="title-period">.</span></h2>
        <p>A steady journey of learning and growth.</p>
      </div>
      <div className="education-list">
        {education.map((item, index) => (
          <article className="education-card" key={item.degree}>
            <span className="education-index">0{index + 1}</span>
            <div className="education-main">
              <h3>{item.degree}</h3>
              <p>{item.institution}</p>
            </div>
            <span className="education-year">{item.year}</span>
            <span className="education-result">{item.result}</span>
            <span className="education-arrow" aria-hidden="true">↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}
