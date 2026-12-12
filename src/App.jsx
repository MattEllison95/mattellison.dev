import { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

const sections = [
  ["experience", "Experience"],
  ["projects", "Independent Work"],
  ["skills", "Skills"],
  ["education", "Education"],
];

const roles = [
  ["Technical Team Lead", "Jan 2026 – Present"],
  ["Lead Software Engineer", "Jul 2022 – Dec 2025"],
  ["Software Engineer", "Jan 2021 – Jul 2022"],
  ["Junior Software Engineer", "May 2019 – Jan 2021"],
  ["Software Developer Intern", "Nov 2017 – May 2019"],
];

const skills = [
  ["Mobile", "Swift, Objective-C, UIKit, iOS SDK, Kotlin, Android SDK, Kotlin Multiplatform, React Native"],
  ["Backend & data", "Java, Spring Boot, REST APIs, SQL, data warehousing, mobile analytics"],
  ["AI & automation", "I build editorial tools with LLM APIs and use MCP to connect AI agents to our CMS and data warehouse. These tools cut manual work and lowered our cost per content item."],
  ["Device features", "Bluetooth, iBeacon, location services, push notifications, offline storage"],
  ["Integrations", "Payments, booking platforms, email and customer acquisition tools"],
  ["Delivery", "Sprint planning, QA coordination, feature flags, remote configuration, App Store and Google Play releases"],
];

function EmailLink() {
  const email = "matt@ellison.email";
  return (
    <a className="email" href={`mailto:${email}`}>
      <span className="icon" aria-hidden="true" />{email}
    </a>
  );
}

function Header() {
  const [expanded, setExpanded] = useState(false);
  const [dark, setDark] = useState(document.documentElement.dataset.theme === "dark");
  const toggleTheme = () => {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // The switch still works when the browser blocks storage.
    }
  };

  return (
    <header className="wrap" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false);
    }} onKeyDown={event => {
      if (expanded && event.key === "Escape") {
        setExpanded(false);
        document.getElementById("menu").focus();
      }
    }}>
      <button id="menu" aria-controls="navigation" aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}>Menu</button>
      <nav id="navigation" aria-label="Resume sections" className={expanded ? "expanded" : ""}>
        {sections.map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={() => setExpanded(false)}>{label}</a>
        ))}
      </nav>
      <button className="theme" aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
        onClick={toggleTheme}>
        <span className="icon" aria-hidden="true" />
      </button>
    </header>
  );
}

function Intro() {
  return (
    <div id="top" className="hero">
      <div className="landscape" aria-hidden="true">
        <div className="sky" />
        <div className="clouds" />
        <div className="mountains" />
        <div className="forest" />
      </div>
      <Header />
      <section className="intro wrap" aria-labelledby="intro-heading">
        <h1 id="intro-heading">Matt Ellison</h1>
        <p className="role">Software Engineer</p>
        <p className="summary">
          I build iOS and Android apps for audio tours and personal finance, along with the services behind them.
        </p>
        <div className="links">
          <a className="download" download href="/Matt-Ellison-Resume.pdf">
            <span className="icon" aria-hidden="true" />Download resume
          </a>
          <a href="https://github.com/MattEllison95"><FaGithub aria-hidden="true" />GitHub</a>
          <a href="https://www.linkedin.com/in/matt-ellison-835a01b9/"><FaLinkedin aria-hidden="true" />LinkedIn</a>
          <EmailLink />
          <a className="print-only" href="https://mattellison.dev">mattellison.dev</a>
        </div>
      </section>
    </div>
  );
}

function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading">
      <h2 id="experience-heading">Experience</h2>
      <article className="record job">
        <div className="job-meta">
          <h3><a className="external" href="https://travelstorys.com/">TravelStorysGPS, LLC</a></h3>
          <p className="date">Nov 2017 – Present · Remote</p>
          <ol className="timeline" aria-label="Roles at TravelStorysGPS, most recent first">
            {roles.map(([title, dates]) => (
              <li key={title}>{title}<span>{dates}</span></li>
            ))}
          </ol>
        </div>
        <div className="job-description">
          <p>Hands-on engineer on a two-person engineering team building a location-based audio content platform. My work spans native iOS and Android apps, backend services, an internal CMS, analytics infrastructure, and customer-facing web properties.</p>
          <p>I take features from early product conversations through public release, including a major rearchitecture from single-purpose audio player to broader engagement platform. I built the analytics setup now used for product decisions, designed content and localization tooling that turns week-long manual work into a single session, and added AI-assisted workflows that reduce editorial overhead.</p>
          <p>I also own third-party integrations across payments, booking, email, and customer acquisition tooling, coordinate with QA, help scope sprint work, and manage App Store and Google Play releases.</p>
          <ul aria-label="Experience highlights">
            <li>Product rearchitecture</li>
            <li>Unified analytics layer</li>
            <li>Localization and bulk content tooling</li>
            <li>AI-assisted editorial workflows</li>
            <li>Store-compliant integrations</li>
          </ul>
        </div>
      </article>
    </section>
  );
}

function IndependentWork() {
  return (
    <section id="projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading">Independent Work</h2>
      <div className="record job company">
        <div>
          <h3>XYZZY, LLC</h3>
          <p className="founder">Founder &amp; Software Engineer</p>
        </div>
        <p>I run XYZZY, an independent software and hardware company. I take products from initial concept through development, deployment, and ongoing customer support.</p>
      </div>
      <div className="projects">
        <article>
          <h4><a className="external" href="https://setaside.money/">Set Aside Money</a></h4>
          <p>A budgeting app that helps you set money aside for upcoming expenses and see what’s left to spend. I work on the mobile apps, web interface and bank connections.</p>
        </article>
        <article>
          <h4><a className="external" href="https://macmesh.xyzzy.computer/">MacMesh</a></h4>
          <p>A way to send messages over mesh radio from a vintage Macintosh. A board plugs into the modem port, and the software runs on System 6 and 7.</p>
        </article>
      </div>
    </section>
  );
}

function App() {
  return (
    <>
      <a className="skip" href="#experience">Skip to experience</a>
      <Intro />
      <main className="wrap">
        <Experience />
        <IndependentWork />
        <section id="skills" aria-labelledby="skills-heading">
          <h2 id="skills-heading">Skills</h2>
          <dl>
            {skills.map(([area, tools]) => (
              <div key={area}><dt>{area}</dt><dd>{tools}</dd></div>
            ))}
          </dl>
        </section>
        <section id="education" aria-labelledby="education-heading">
          <h2 id="education-heading">Education</h2>
          <article className="record">
            <p className="date">Fall 2015 – Spring 2019</p>
            <div>
              <h3>University of Colorado Colorado Springs</h3>
              <p>Bachelor of Innovation in Game Design and Development<br />Minor in Computer Science</p>
              <a className="external degree" href="https://innovation.uccs.edu/about/faq">What is a Bachelor of Innovation?</a>
            </div>
          </article>
        </section>
      </main>
      <footer className="wrap">
        <nav aria-label="Footer">
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
        </nav>
        <EmailLink />
        <div className="credits">
          <span>© {new Date().getFullYear()} Matt Ellison</span>
          <a href="https://ansimuz.itch.io/mountain-dusk-parallax-background">Pixel art by Luis Zuno (Ansimuz)</a>
        </div>
        <a href="#top">Back to top <span className="icon" aria-hidden="true" /></a>
      </footer>
    </>
  );
}

export default App;
