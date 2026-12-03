const h3Style = { fontSize: "19px", marginBottom: "4px" };

export default function Resume({ h1Cls }) {
  const download = () => {
    window.open("/pdf/resume.pdf", "_blank", "noopener");
  };

  return (
    <div
      style={{
        paddingTop: "72px",
        display: "flex",
        flexDirection: "column",
        gap: "40px",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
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
            src="/images/resume/thumbnail.png"
            alt="Résumé thumbnail"
            style={{
              width: "56px",
              height: "auto",
              display: "block",
              borderRadius: "4px",
              boxShadow: "0 0 0 1px var(--line)",
            }}
          />
          <span
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "2px",
              textAlign: "left",
            }}
          >
            <span style={{ fontWeight: 500, fontSize: "15px" }}>
              Download résumé ↓
            </span>
            <span className="meta">PDF · 1 page</span>
          </span>
        </button>
      </div>

      <div className="rise-animation" style={{ borderBottom: "1px solid var(--line)" }}>
        <section className="cv-entry">
          <h2 className="meta section-heading">Summary</h2>
          <p style={{ fontSize: "18px", lineHeight: 1.7, maxWidth: "60ch" }}>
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
          <div
            style={{ display: "flex", flexDirection: "column", gap: "22px" }}
          >
            <div className="two-column-row">
              <div>
                <h3 style={h3Style}>Bachelor of Information Technology</h3>
                <p>UniSQ (University of Southern Queensland)</p>
                <p className="muted">
                  Network &amp; Cybersecurity major | Software Engineering Focus
                </p>
              </div>
              <span className="meta">Expected 2028</span>
            </div>
            <div className="two-column-row">
              <div>
                <h3 style={h3Style}>Associate of Arts in Playwriting</h3>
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
              <h3 style={h3Style}>Team Member</h3>
              <p>Coles Supermarkets, Buderim QLD</p>
              <p className="muted" style={{ marginTop: "6px" }}>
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
            <dd style={{ margin: 0 }}>Python, JavaScript, SQL</dd>
            <dt className="muted">Web</dt>
            <dd style={{ margin: 0 }}>HTML, CSS, React, TypeScript</dd>
            <dt className="muted">Frameworks</dt>
            <dd style={{ margin: 0 }}>Flask, FastAPI</dd>
            <dt className="muted">Networking</dt>
            <dd style={{ margin: 0 }}>TCP/IP, HTTP, DNS</dd>
            <dt className="muted">Cloud &amp; Tools</dt>
            <dd style={{ margin: 0 }}>Git, Vercel, Cloudflare, Supabase</dd>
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
