const groups = [
  {
    number: "01",
    title: "Technical skills",
    items: ["Java (Basic)", "HTML", "Basic Computer Knowledge"],
    featured: true,
  },
  {
    number: "02",
    title: "Core strengths",
    items: [
      "Willingness to learn",
      "Adaptability",
      "Teamwork",
      "Problem-solving approach",
    ],
  },
  {
    number: "03",
    title: "Languages known",
    items: ["Bengali", "English"],
  },
];

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="section-heading">
        <span className="section-number">03</span>
        <p className="section-kicker">WHAT I BRING</p>
      </div>
      <div className="section-title-row">
        <h2>Skills<span className="title-period">.</span></h2>
        <p>Foundational skills, a thoughtful approach, and room to grow.</p>
      </div>
      <div className="skills-grid">
        {groups.map((group) => (
          <article
            className={`skill-card${group.featured ? " skill-card-featured" : ""}`}
            key={group.title}
          >
            <span className="skill-number">{group.number}</span>
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>
                  <span className="skill-bullet" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
