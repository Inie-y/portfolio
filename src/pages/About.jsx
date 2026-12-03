const TIMELINE = [
  [
    "2022",
    "Completed Associate of Arts in Playwriting, Baekseok Arts University, South Korea",
  ],
  ["2022", "Moved to Australia"],
  ["2024", "Joined Coles Supermarkets (Buderim QLD) as a Team Member"],
  ["2025", "Commenced Bachelor of Information Technology at UniSQ"],
  ["2026", "Developed Personal Portfolio Website"],
  ["2026", "Built and deployed BookChive; started developing Cheap Chopsticks"],
  ["2028", "Expected Graduation, UniSQ (Network & Cybersecurity major)"],
];

export default function About({ h1Cls }) {
  return (
    <div
      style={{
        paddingTop: "72px",
        display: "flex",
        flexDirection: "column",
        gap: "40px",
      }}
    >
      <h1 eyebrow="Professional Identity" h1Cls={h1Cls}>
        About
      </h1>

      <section className="action-section rise-animation" id="story">
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <p className="action-section__title">Prologue</p>
          <div className="dot-pattern">
            <img
              src="/images/identity/photo.jpg"
              alt="Sangin Yoon smiling and holding up a pair of chopsticks"
              style={{
                width: "100%",
                aspectRatio: "1 / 1",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>
        </div>
        <div className="prose">
          <p>
            In Korea, we use the same word — ‘jjada’{" "}
            <strong className="keyword-highlight">짜다</strong> — for both writing code and
            writing a screenplay. That’s not a coincidence for me.
          </p>
          <p>
            I graduated from a performing arts college in Korea with a major in
            Playwriting, and now I’m studying IT at UniSQ, majoring in Network
            &amp; Cybersecurity, with a secondary focus on Software Engineering.
            The move between those worlds felt less like a career change and
            more like a continuation — all are about structure, logic, and
            finding the right way to solve the problems.
          </p>
          <p>
            I bring a writer’s instinct for story and detail into everything I
            build. When I look at data, I look for a narrative. When I write
            code, I think about the person on the other end. I want the things I
            make to be clear, and worth paying attention to.
          </p>
          <p>
            Having lived in both Korea and Australia, I connect ideas across
            cultures — and I believe that shows in how I approach problems.
            Right now, I am learning to build. Eventually, I want to build
            things that genuinely connect with people.
          </p>
        </div>
      </section>

      <section className="action-section rise-animation">
        <div>
          <p className="action-section__title">Act I</p>
          <p className="meta">Creating</p>
        </div>
        <div className="prose">
          <p>I have always enjoyed creating.</p>
          <p>
            Before studying IT, I was interested in creative work such as
            screenwriting and storytelling. When I entered university, I wanted
            to combine that creative interest with technology and build
            something that people could actually use.
          </p>
        </div>
      </section>

      <section className="action-section rise-animation">
        <div>
          <p className="action-section__title">Act II</p>
          <p className="meta">The incident</p>
        </div>
        <div className="prose">
          <p>One event changed the way I thought about software development.</p>
          <p>
            A programmer accidentally exposed an API key when uploading a
            project to GitHub. Fortunately, the mistake was discovered before
            serious damage occurred. At first, I thought the lesson was simple:
            learn how APIs work and avoid making the same mistake.
          </p>
          <p>
            The more I thought about it, however, the more I realised that the
            problem was larger than a lack of technical knowledge. If a small
            oversight could create a security risk, then every system must
            contain similar points of failure.
          </p>
        </div>
      </section>

      <section className="action-section rise-animation">
        <div>
          <p className="action-section__title">Act III</p>
          <p className="meta">Maintaining</p>
        </div>
        <div className="prose">
          <p>Building BookChive reinforced this idea.</p>
          <p>
            Initially, I was interested in getting features to work. Later, I
            found myself spending more time dealing with synchronisation,
            backups, reliability, maintenance, and security.
          </p>
          <p className="emphasis">
            Creating software turned out to be only a small part of maintaining
            it.
          </p>
          <p>
            As a result, my interests gradually shifted from simply creating
            software to understanding how software can be protected, maintained,
            and trusted.
          </p>
          <p>
            For this reason, I chose Network &amp; Cybersecurity as my major.
          </p>
          <p>
            I still enjoy building software, but I have become equally
            interested in what happens after deployment. My goal is not only to
            create useful systems, but also to ensure that they remain reliable,
            secure, and sustainable over time.
          </p>
        </div>
      </section>

      <section className="rise-animation">
        <h2 className="meta section-heading">
          Timeline
        </h2>
        <dl style={{ margin: 0, borderBottom: "1px solid var(--line)" }}>
          {TIMELINE.map(([year, text], i) => (
            <div
              key={i}
              className="two-column-row"
              style={{
                padding: "14px 0",
                borderTop: "1px solid var(--line)",
                gridTemplateColumns: "80px minmax(0,1fr)",
              }}
            >
              <dt className="meta">{year}</dt>
              <dd style={{ margin: 0 }}>{text}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
