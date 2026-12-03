// Notes (reflections). The list is sorted by date, newest first.
const entries = [
  {
    id: "p1",
    date: "2025-05-14",
    tags: ["webdev", "frontend", "backend"],
    title: "Understanding What Happens Behind F12",
    body: (
      <>
        <p>
          I often found myself opening the browser’s Developer Tools (F12) and
          staring at them, hoping to find a clue. Most of the time, I was not
          even sure what I was looking for. I simply hoped that something on the
          screen would help me understand what I was missing.
        </p>
        <p>
          Last semester, I took a course focused on full-stack development. It
          was my first time properly learning concepts such as backend software
          development and API integration.
        </p>
        <p>
          One of my biggest weaknesses at the time was networking. I understood
          concepts such as HTML, databases, and programming individually, but I
          struggled to follow how data moved through an entire web application.
        </p>
        <p>
          The hardest part was not learning individual concepts. It was
          understanding where one responsibility ended and another began. When
          working on a full-stack application, I often found it difficult to
          distinguish which problems belonged to the frontend, backend,
          database, or networking layer.
        </p>
        <p>
          I spent a considerable amount of time studying for this course. As I
          gained more practical experience through hands-on exercises, I
          gradually became more comfortable with the concepts. Whenever I
          learned something new in networking or web development, I would open
          Developer Tools and try to find it in a real application. Most of the
          time, I did not discover any groundbreaking solution. Instead, I made
          small changes, observed the results, and gradually improved my
          understanding.
        </p>
        <p>
          This full-stack development course was the first time I had to bring
          all of these separate concepts together into a single application.
          That transition was challenging, but it also gave me a much clearer
          understanding of how modern web systems actually work.
        </p>
      </>
    ),
  },
  {
    id: "p2",
    date: "2026-11-22",
    tags: ["system design", "performance", "cloud"],
    title: "Assumptions < Measurement",
    body: (
      <>
        <p>
          When I started working on my first personal project, BookChive, I was
          satisfied just being able to access the website from my mobile phone.
          A server felt like something that simply needed to be plugged into an
          outlet, so I did not initially consider whether it was suitable for
          the project.
        </p>
        <p>
          I tried Railway for deployment, but it failed because it reinitialised
          files on every deployment. I would have needed to implement persistent
          storage, which did not fit with the existing raw-file and program
          structure. Therefore, I cancelled my original plan and chose to use
          Cloudflare instead. However, the server could not function
          independently because all file data and crawler login credentials
          resided on my laptop.
        </p>
        <p>
          As a result, I divided the system into tasks that could be performed
          while the PC was offline and tasks that required the PC to be running.
        </p>
        <figure className="code-block">
          <figcaption className="code-block__header">
            <span>sync-architecture.txt</span>
            <span>BookChive</span>
          </figcaption>
          <div
            className="code-diagram"
            role="img"
            aria-label="Architecture: the PC holds the source of truth in raw/ and runs the Flask server and sync-watch, which pulls and pushes every minute to a Cloudflare Worker. The Worker uses D1 for the book index, annotations, edits and command queue, and R2 for a book-body cache. The mobile PWA talks to the Worker."
          >
            <div>
              <span className="code-diagram__name">PC</span>&nbsp;(source of truth:{" "}
              <span className="code-diagram__keyword">raw/</span>)
            </div>
            <div>
              <span className="code-diagram__comment">&nbsp;├─ </span>
              <span className="code-diagram__name">Flask server</span>
            </div>
            <div>
              <span className="code-diagram__comment">&nbsp;└─ </span>
              <span className="code-diagram__name">sync-watch</span>
              <span className="code-diagram__comment">&nbsp;──</span>pull/push (
              <span className="code-diagram__keyword">1 min</span>)<span className="code-diagram__comment">──┐</span>
            </div>
            <div>
              <span className="code-diagram__comment">{nbsp(36)}▼</span>
            </div>
            <div>
              {nbsp(26)}
              <span className="code-diagram__name">Cloudflare Worker</span>
            </div>
            <div>
              <span className="code-diagram__comment">{nbsp(27)}├─ </span>
              <span className="code-diagram__keyword">D1</span>: book index, annotations, edits,
              command queue
            </div>
            <div>
              <span className="code-diagram__comment">{nbsp(27)}└─ </span>
              <span className="code-diagram__keyword">R2</span>: book-body cache
            </div>
            <div>
              <span className="code-diagram__comment">{nbsp(36)}▲</span>
            </div>
            <div>
              {nbsp(30)}
              <span className="code-diagram__name">Mobile PWA</span>
            </div>
          </div>
        </figure>
        <p>
          Reading progress, bookmarks, and highlights are stored in D1. When the
          PC is running, only changed data is synchronised and merged every
          minute. Deletions are recorded as tombstones to prevent removed data
          from being restored during synchronisation. Previously read book
          content is cached in R2 so that it can be reopened even while the PC
          is offline. Operations that require the PC, such as merging or
          deleting files, are placed in a D1 queue and displayed as “Queued”.
          Rather than hiding the unsynchronised state, I chose to make it
          visible to users.
        </p>
        <p>
          Designing a synchronisation model that matched my environment required
          far more consideration than I expected, and there are still many areas
          that could be improved. However, the process taught me how to design a
          system around a server that is not always online, and that work is
          still ongoing.
        </p>
        <p>Even after restructuring the server, another problem appeared.</p>
        <p>
          The data stored in Cloudflare loaded correctly, but using the
          application on mobile consumed more data and battery power than
          expected. At first, I assumed that the one-minute synchronisation
          cycle was responsible. However, after measuring actual network
          activity, I found that there were zero network requests while the
          application was open. Since the server was offline, this made sense.
        </p>
        <figure className="note-figure">
          <div className="note-figure__images">
            <img
              className="screenshot-image"
              src={`${import.meta.env.BASE_URL}images/notes/2026-11-22/devlog_sync.png`}
              alt="DEVLOG entry, 22 Nov 2026: while testing the phone library cache, D1 MAX(updated_at) kept moving so the cache version never matched; sync_watch.log showed a sync every 2.5 minutes re-applying the same 3 rating edits, and a utf-8 surrogate error when pulling from the phone."
            />
            <img
              className="screenshot-image"
              src={`${import.meta.env.BASE_URL}images/notes/2026-11-22/devlog_battery.png`}
              alt="DEVLOG entry, 22 Nov 2026: Phone battery — the library list is kept on the device, and a version check decides whether to download it."
            />
          </div>
          <figcaption className="meta">
            From DEVLOG-2026-11.md, 22 Nov 2026 — what the measurements actually
            showed.
          </figcaption>
        </figure>
        <p>
          The measurements pointed somewhere else. On the phone, the drain came
          from the Samsung Internet browser’s read-aloud feature; installing the
          app as an APK and using the built-in text-to-speech engine fixed it.
          The sync log revealed a second problem: the same three rating edits
          were re-applied on every pass, so D1’s <code>MAX(updated_at)</code>{" "}
          kept moving and the phone’s cached library never matched. The library
          list is now kept on the device, and a version check decides whether it
          needs to be downloaded at all.
        </p>
        <p>
          One lesson I have repeatedly learned throughout my IT studies is that
          the real problem is often not where I initially expect it to be. This
          project reinforced a lesson I continue to encounter in software
          development: assumptions are useful for forming hypotheses, but
          measurements are what reveal the real problem.
        </p>
      </>
    ),
  },
  {
    id: "p3",
    date: "2026-10-21",
    tags: ["software engineering", "performance"],
    title: "The Importance of the Triple Constraints",
    body: (
      <>
        <p>
          During the Software Management course in my last trimester, I did not
          fully appreciate the importance of project management concepts. The
          Triple Constraints seemed obvious and somewhat clichéd. Although the idea made
          sense, it felt disconnected from actual software development.
        </p>
        <p>
          However, my perspective changed while developing my personal project,
          BookChive (Book + Archive). BookChive began as a simple way to save
          news articles to local storage. There was no budget or organised
          project schedule, and the project scope was highly uncertain.
          Questions such as whether to support images in addition to text, and
          how to organise series and classification systems, continuously
          introduced new requirements. As the scope expanded, the time and
          effort required for development and maintenance increased as well.
        </p>
        <p>
          One of the biggest consequences of this expanding scope was
          performance. Initially, loading times were acceptable, but as more
          features and data were added, the retrieval structure became
          increasingly inefficient. The introduction of a series system without
          sufficient planning eventually caused significant performance issues.
          By introducing an indexing structure and removing unnecessary repeated
          operations, the loading time was reduced to around two seconds. This
          experience taught me that non-functional requirements, such as
          performance, must be considered during the design stage rather than as
          an afterthought.
        </p>
        <p>
          Looking back, BookChive started as a small Python script consisting of
          around twenty lines of code. Today, it has evolved into a much more
          complex project involving a browser extension, Cloudflare services,
          APIs, a domain, and databases. As the project grew, I began to
          understand why the lecturer repeatedly emphasised the importance of
          defining core requirements before development begins.
        </p>
        <p>
          More importantly, requirements are not simply a list of features.
          Non-functional requirements, including scalability, performance,
          maintainability, and future adaptability, must also be considered.
          Adding new features is relatively easy. Maintaining them over time is
          much more difficult.
        </p>
        <p>
          The technical knowledge and experience gained from BookChive may
          eventually be replaced by newer technologies. However, the lessons of
          project management, such as managing scope, prioritising requirements,
          and balancing time and effort, will remain valuable in future
          projects. Looking back, the project did not struggle because of a lack
          of budget. It struggled because its scope grew faster than its design.
          Through this experience, I came to understand why the Triple
          Constraints are such an important concept in software project management.
        </p>
      </>
    ),
  },
  {
    id: "p4",
    date: "2026-07-28",
    tags: ["software engineering", "testing"],
    title: "It Worked Until It Didn’t",
    body: (
      <>
        <p>
          I originally added an automatic series-merging system to help users
          manage their libraries more easily.
        </p>
        <p>
          The idea was simple. If multiple files appeared to belong to the same
          series, based on factors such as author names, chapter numbers, or
          naming patterns, the system would merge them automatically.
        </p>
        <p>
          However, the classification logic proved far less accurate than
          expected. Limited data and insufficient testing led to incorrect
          results. Many unrelated series were merged together, and some data was
          lost because no backup system existed at the time. Even now, I cannot
          say with certainty which files were affected or why specific errors
          occurred.
        </p>
        <p>
          Through this experience, I learned the difference between a working
          feature and a trustworthy feature. At the time, I was focused almost
          entirely on automating the process. What I failed to consider was who
          would be responsible if the automation made the wrong decision.
        </p>
        <p>
          As a result, I removed the automatic merging logic and replaced it
          with a merge suggestion system. Potential matches are now presented to
          users and must be manually confirmed through the management page. When
          a feature cannot guarantee sufficient accuracy, allowing users to make
          the final decision is often a safer design choice.
        </p>
        <p>
          Looking back, this experience also taught me the importance of backups
          and version control. When developing a feature that modifies user
          data, it is just as important to consider how to recover from failure
          as it is to implement the feature itself. Today, I use Git branches
          when developing new features and merge them only after testing. It was
          a lesson that seemed obvious when I first encountered it in university
          lectures, but became far more meaningful once I experienced the
          consequences in a real project.
        </p>
      </>
    ),
  },
  {
    id: "p5",
    date: "2026-12-01",
    tags: ["cybersecurity", "automation"],
    title: "Just Because I Could",
    body: (
      <>
        <p>
          It started with a simple idea: extending a Chrome extension that
          bypassed right-click restrictions simply because I could.
        </p>
        <p>
          As the project grew, I experimented with various crawling techniques,
          including cURL requests, DOM parsing, and Selenium automation.
          Different websites required different approaches, but in most cases,
          if content could be viewed in a browser, it could be extracted
          somehow. The original goal was straightforward: support as many
          publicly accessible URLs as possible.
        </p>
        <p>
          What surprised me was how accessible most web content actually was.
          Although websites employed different forms of protection, I found that
          completely preventing data collection was extremely difficult. Most
          protection mechanisms did not make access impossible. Instead, they
          simply made crawling more difficult and time-consuming.
        </p>
        <p>
          As the project grew, another question emerged: who does this data
          belong to?
        </p>
        <p>
          BookChive was designed as a personal archiving tool, not a platform
          for redistributing content. However, after building crawlers for
          multiple websites, I found myself hesitating to publish parts of the
          codebase on GitHub. The implementation itself was not particularly
          complex, and there was nothing inherently malicious about it. Still,
          public software rarely remains limited to its original purpose.
        </p>
        <p>
          The more websites the project supported, the less interested I became
          in whether something could be collected and the more interested I
          became in whether it should be.
        </p>
        <p>Technical capability and permission are not the same thing.</p>
        <p>
          As developers, it is easy to become fascinated by what is possible.
          Crawling a site, extracting data, or automating a process can feel
          like a puzzle waiting to be solved. But from the perspective of
          creators and platform owners, other concerns exist: copyright,
          ownership, attribution, and control over how content is used.
        </p>
        <p>
          One of the most interesting lessons from this project was not about
          web scraping itself. It was about the limits of technical solutions.
        </p>
        <p>
          No technology provides perfect protection. Every system ultimately
          relies on a combination of technical controls, policies, legal
          frameworks, user behaviour, and social expectations. Remove enough of
          those layers, and technology alone is rarely sufficient.
        </p>
        <p>BookChive began as an experiment driven largely by curiosity.</p>
        <p>
          It ended up becoming a reminder that building software is not only
          about asking what can be done, but occasionally stopping to ask why.
        </p>
      </>
    ),
  },
  {
    id: "p6",
    date: "2026-12-03",
    tags: ["ai", "learning journey", "future ICT careers"],
    title: "Left Behind or Losing Skills?",
    body: (
      <>
        <p>
          Kim Jaeseo, a developer in Korea, once said that if you do not use AI,
          you fall behind, and if you do use AI, you regress.
        </p>
        <p className="meta">
          Source:{" "}
          <a
            href="https://www.youtube.com/post/Ugkxb_z4I7uPFHVqWbvN3GzXotdyi2yQWZgV"
            target="_blank"
            rel="noopener"
          >
            Kim Jaeseo, YouTube community post ↗
          </a>
        </p>
        <p>
          I faced a small version of that question in my networking class. I could
          not yet understand the seven layers properly, and reading packets was far
          harder than I expected. Many unfamiliar types of packets appeared every
          second, so I turned to AI to help me work through them.
        </p>
        <p>
          I also use AI actively in another project, BookChive. Almost every
          language and technology in it, including Flask, cloud services, and
          TypeScript, was something I first met through AI, and there is still a
          lot of logic in it that I do not fully understand.
        </p>
        <p>
          Even so, the productivity was real. As a student, I was able to finish a
          reader app of reasonably good quality. However, the more I worked on
          BookChive, the more frustrated I became that my understanding had a
          limit even though my productivity did not. That made me want to try a
          project where I used AI as little as possible.
        </p>
        <p>
          That project was Cheap Chopsticks, which needed sales information from
          Coles. Finding it turned out to be difficult. I used AI to solve part of
          the problem, but uploading next week’s catalogue still failed, and I
          could not understand the logic behind the code either. It felt like a
          rough fix, and not understanding it left me uneasy.
        </p>
        <p>
          Since this was a personal project, I decided to connect and use the
          information from a web page I had found, called half-price. For me,
          minimising AI meant using it as a tutor. After working out an answer on
          my own, I would ask whether it was right and only take hints.
        </p>
        <p>
          The site returns sales information for Coles and Woolworths. At least I
          understood it, and I confirmed it by inspecting its packets. It was the
          best I could do.
        </p>
        <p className="emphasis">
          The AI code was productive, but I never felt that I was growing.
        </p>
        <p>
          What I wanted from a personal project was growth. Looking back, this
          was my attempt to keep that balance.
        </p>
      </>
    ),
  },
];

export const NOTES = [...entries].sort((a, b) => b.date.localeCompare(a.date));

export const TAGS = [...new Set(NOTES.flatMap((n) => n.tags))];

// a run of non-breaking spaces, used to indent the ASCII diagram
function nbsp(n) {
  return " ".repeat(n);
}
