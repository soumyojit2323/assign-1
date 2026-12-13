const contactDetails = [
  {
    label: "Phone",
    value: "9775963113",
    href: "tel:9775963113",
    icon: "↗",
  },
  {
    label: "Email",
    value: "itssoumyojitdey2004@gmail.com",
    href: "mailto:itssoumyojitdey2004@gmail.com",
    icon: "↗",
  },
  {
    label: "Address",
    value: "Arambagh, Hooghly, West Bengal, India",
    href: null,
    icon: "⌖",
  },
];

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-inner">
        <div className="section-heading">
          <span className="section-number">04</span>
          <p className="section-kicker">SAY HELLO</p>
        </div>
        <div className="contact-layout">
          <div>
            <p className="contact-pretitle">HAVE AN OPPORTUNITY IN MIND?</p>
            <h2>
              Let’s make
              <br />
              <span>something</span>
              <br />
              happen.
            </h2>
          </div>
          <div className="contact-details">
            <p className="contact-intro">
              I’d be glad to hear from you. Feel free to reach out.
            </p>
            {contactDetails.map((detail) => (
              <div className="contact-row" key={detail.label}>
                <span className="contact-label">{detail.label}</span>
                {detail.href ? (
                  <a className="contact-value" href={detail.href}>
                    {detail.value}
                    <span aria-hidden="true">{detail.icon}</span>
                  </a>
                ) : (
                  <p className="contact-value">
                    {detail.value}
                    <span aria-hidden="true">{detail.icon}</span>
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
