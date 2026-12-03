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
            performance. Seeking an internship to develop skills in software engineering,
            cloud infrastructure and IT systems, with a goal of building a career in
            cybersecurity.
          </p>
        </section>

        <section className="cv-entry">
          <h2 className="meta section-heading">Projects</h2>
          <div className="cv-entry__list">
            <div>
              <h3 className="cv-entry__title">BookChive</h3>
              <p>Personal reading archive and mobile reader</p>
              <p className="meta cv-entry__stack">
                Python, Flask, SQLite, React, TypeScript, Cloudflare (Workers,
                D1, R2)
              </p>
              <ul className="cv-entry__bullets">
                <li>
                  Synced local PC data with Cloudflare for offline mobile access
                  and deferred edits.
                </li>
                <li>
                  Reduced library loading time from ~10s to ~2s for 6,000 items.
                </li>
                <li>
                  Replaced error-prone automatic series merging with
                  user-confirmed suggestions to prevent missing episodes.
                </li>
              </ul>
            </div>
            <div>
              <p className="meta">In development</p>
              <h3 className="cv-entry__title">Cheap Chopsticks</h3>
              <p>Korean meal recommendation web app based on supermarket specials</p>
              <p className="meta cv-entry__stack">
                Python, FastAPI, React, TypeScript, Supabase, Vercel
              </p>
              <ul className="cv-entry__bullets">
                <li>
                  Developing a web application that connects supermarket
                  specials with Korean recipes and estimated meal costs.
                </li>
                <li>
                  Integrating backend APIs and a React frontend to provide
                  recipe and cost information.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="cv-entry">
          <h2 className="meta section-heading">Skills</h2>
          <dl className="key-value-list">
            <dt className="muted">Programming</dt>
            <dd>Python, JavaScript, SQL</dd>
            <dt className="muted">Web</dt>
            <dd>HTML, CSS, React, TypeScript</dd>
            <dt className="muted">Networking</dt>
            <dd>TCP/IP, HTTP, DNS</dd>
            <dt className="muted">Frameworks</dt>
            <dd>Flask, FastAPI</dd>
            <dt className="muted">Cloud &amp; Tools</dt>
            <dd>Git, Vercel, Cloudflare, Supabase</dd>
            <dt className="muted">Certification</dt>
            <dd>
              CCNA <span className="muted">(in progress)</span>
            </dd>
            <dt className="muted">Languages</dt>
            <dd>Korean, English</dd>
          </dl>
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
      </div>
    </div>
  );
}
