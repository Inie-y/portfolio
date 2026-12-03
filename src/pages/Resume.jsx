export default function Resume({ h1Cls }) {
  const download = () => {
    window.open(`${import.meta.env.BASE_URL}pdf/resume.pdf`, "_blank", "noopener");
  };

  return (
    <div className="resume-page">
      <div className="resume-header">
        <h1
          className={h1Cls}
        >
          Resume
        </h1>
        <button
          className="resource-download"
          onClick={download}
          aria-label="Download résumé as PDF"
        >
          <img
            src={`${import.meta.env.BASE_URL}images/resume/thumbnail.png`}
            alt="Résumé thumbnail"
            className="resource-download__thumbnail"
          />
          <span className="resource-download__text">
            <span className="resource-download__label">
              Download résumé ↓
            </span>
            <span className="meta">PDF · 1 page</span>
          </span>
        </button>
      </div>

      <div className="rise-animation resume-sheet">
        <section className="cv-entry">
          <h2 className="meta section-heading">Summary</h2>
          <p className="cv-entry__summary">
            IT student majoring in Network &amp; Cybersecurity with practical
            experience in software development, cloud deployment and system
            optimisation. Built and deployed web applications, implemented
            cloud-based data synchronisation, and improved application
            performance. Seeking opportunities to develop skills in software
            engineering, cloud infrastructure and IT systems.
          </p>
        </section>

        <section className="cv-entry">
          <h2 className="meta section-heading">Education</h2>
          <div className="cv-entry__list">
            <div className="two-column-row">
              <div>
                <h3 className="cv-entry__title">Bachelor of Information Technology</h3>
                <p>UniSQ (University of Southern Queensland)</p>
                <p className="muted">
                  Network &amp; Cybersecurity major | Software Engineering Focus
                </p>
              </div>
              <span className="meta">Expected 2028</span>
            </div>
            <div className="two-column-row">
              <div>
                <h3 className="cv-entry__title">Associate of Arts in Playwriting</h3>
                <p>Baekseok Arts University, South Korea</p>
              </div>
              <span className="meta">2022</span>
            </div>
          </div>
        </section>

        <section className="cv-entry">
          <h2 className="meta section-heading">Experience</h2>
          <div className="two-column-row">
            <div>
              <h3 className="cv-entry__title">Team Member</h3>
              <p>Coles Supermarkets, Buderim QLD</p>
              <p className="muted cv-entry__note">
                Supported daily store operations and customer service in a
                fast-paced environment.
              </p>
            </div>
            <span className="meta">2024 – Present</span>
          </div>
        </section>

        <section className="cv-entry">
          <h2 className="meta section-heading">Technical Skills</h2>
          <dl className="key-value-list">
            <dt className="muted">Programming</dt>
            <dd>Python, JavaScript, SQL</dd>
            <dt className="muted">Web</dt>
            <dd>HTML, CSS, React, TypeScript</dd>
            <dt className="muted">Frameworks</dt>
            <dd>Flask, FastAPI</dd>
            <dt className="muted">Networking</dt>
            <dd>TCP/IP, HTTP, DNS</dd>
            <dt className="muted">Cloud &amp; Tools</dt>
            <dd>Git, Vercel, Cloudflare, Supabase</dd>
          </dl>
        </section>

        <section className="cv-entry">
          <h2 className="meta section-heading">Additional Skills</h2>
          <p>
            UI/UX Design · Creative Problem Solving · Storytelling ·
            Cross-Cultural Communication
          </p>
        </section>
        <section className="cv-entry">
          <h2 className="meta section-heading">Certifications</h2>
          <p>
            CCNA <span className="muted">(in progress)</span>
          </p>
        </section>
        <section className="cv-entry">
          <h2 className="meta section-heading">Languages</h2>
          <p>Korean, English</p>
        </section>
      </div>
    </div>
  );
}
