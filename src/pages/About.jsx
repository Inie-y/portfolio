const TIMELINE = [
  [
    "2022",
    "Completed Associate of Arts in Playwriting, Baekseok Arts University, South Korea",
  ],
  ["2022", "Moved to Australia"],
  ["2024", "Joined Coles Supermarkets as a Team Member"],
  ["2025", "Commenced Bachelor of Information Technology at UniSQ"],
  ["2026", "Developed a personal portfolio website"],
  ["2026", "Built and deployed BookChive; Cheap Chopsticks in development"],
  ["2028", "Expected graduation, UniSQ"],
];

export default function About({ h1Cls }) {
  return (
    <div className="about-page">
      <header className="page-header">
        <p className="meta">Professional Identity</p>
        <h1 className={h1Cls}>About</h1>
      </header>

      <section className="action-section rise-animation" id="story">
        <div className="about-story__intro">
          <p className="action-section__title">Prologue</p>
          <div className="about-story__profile">
            <img
              src={`${import.meta.env.BASE_URL}images/identity/photo.jpg`}
              alt="Sangin Yoon smiling and holding up a pair of chopsticks"
              className="image profile-photo"
            />
            <div className="about-story__caption">
              <p className="about-story__name">Sangin Yoon</p>
              <p className="meta">Building software from Korea to Australia.</p>
            </div>
          </div>
        </div>
        <div className="prose">
          <p>
            In Korea, we use the same word — ‘jjada’{" "}
            <strong className="keyword-highlight">짜다</strong> — for both writing code and
            writing a screenplay. That’s not a coincidence for me.
          </p>
          <a
            className="card link-card"
            href="https://en.wiktionary.org/wiki/%EC%A7%9C%EB%8B%A4"
            target="_blank"
            rel="noopener"
          >
            <span className="card__title">
              짜다 <span className="muted">(jjada) · verb</span>
            </span>
            <span className="link-card__text">
              To make, assemble or piece together; to plan or lay out; to form or
              organize; to knit or weave; to plot.
            </span>
            <span className="meta">en.wiktionary.org ↗</span>
          </a>
          <p>
            I graduated from a performing arts college in Korea with a major in
            Playwriting, and now I’m studying IT at UniSQ, majoring in Network
            &amp; Cybersecurity, with a secondary focus on Software Engineering.
            The move between those worlds felt less like a career change and
            more like a continuation — both are about structure, logic, and
            finding the right way to solve problems.
          </p>
          <p>
            I bring a writer’s instinct for story and detail into everything I
            build. When I look at data, I look for a narrative. When I write
            code, I think about the person on the other end. I want the things I
            make to be clear and worth paying attention to.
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
            oversight could create a security risk, then every system may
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
          <p>
            Recently, I have been hearing how difficult security has become for
            people working in IT. The API key incident was one example. More recently,
            Check Point Research reported on thousands of hacked WordPress sites
            connected to a single operation, and The Hacker News reported that a
            critical flaw in WP Rocket, a WordPress plugin used on more than 5.5
            million sites, was being actively exploited.
          </p>
          <p>
            These stories felt close to me because my latest assignment was
            building a website with WordPress. It reminded me of what I learned
            from BookChive: building something is only a small part of
            maintaining it. Seeing how often that part goes wrong made me more
            certain that I want to work in cybersecurity.
          </p>
          <p>
            For now, I am looking for an internship in software or IT support, and I
            am also planning to build a networking portfolio.
          </p>
          <p className="meta">
            Sources:{" "}
            <a
              href="https://research.checkpoint.com/2026/thousands-of-hacked-wordpress-sites-one-operation-unmasking-stopandprotect/"
              target="_blank"
              rel="noopener"
            >
              Check Point Research ↗
            </a>
            {" · "}
            <a
              href="https://thehackernews.com/2026/12/hackers-target-critical-wp-rocket-flaw.html"
              target="_blank"
              rel="noopener"
            >
              The Hacker News ↗
            </a>
          </p>
        </div>
      </section>

      <section className="rise-animation">
        <h2 className="meta">
          Timeline
        </h2>
        <dl className="timeline">
          {TIMELINE.map(([year, text], i) => (
            <div
              key={i}
              className="two-column-row timeline__row"
            >
              <dt className="meta">{year}</dt>
              <dd className="timeline__text">{text}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
