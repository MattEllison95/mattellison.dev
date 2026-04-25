import { useEffect, useState } from "react";
import { FiBarChart2, FiCode, FiCpu, FiDatabase, FiGitBranch, FiGithub, FiLayers, FiLinkedin, FiMoon, FiRefreshCw, FiServer, FiSmartphone, FiSun, FiTool, FiUsers, FiWifi, FiZap } from "react-icons/fi";
import { SiAndroid, SiApple } from "react-icons/si";
import mattImage from "./assets/matt.jpg";
import travelStorysLogo from "./assets/travelstorys.png";
import uccsLogo from "./assets/uccs.jpg";

const skillCategories = [
  {
    label: "Core Competencies",
    items: [
      { name: "Cross-platform mobile development", icon: FiSmartphone },
      { name: "Backend and API design", icon: FiServer },
      { name: "Data architecture and analytics", icon: FiBarChart2 },
      { name: "AI/LLM integration", icon: FiZap },
      { name: "Third-party platform integrations", icon: FiLayers },
      { name: "Sprint planning and release management", icon: FiRefreshCw },
      { name: "Cross-functional collaboration", icon: FiUsers },
    ],
  },
  {
    label: "Technical Skills",
    items: [
      { name: "Swift", icon: SiApple },
      { name: "Objective-C", icon: SiApple },
      { name: "UIKit", icon: SiApple },
      { name: "Kotlin", icon: SiAndroid },
      { name: "Kotlin Multiplatform", icon: FiSmartphone },
      { name: "iOS SDK", icon: SiApple },
      { name: "Android SDK", icon: SiAndroid },
      { name: "Java Spring Boot", icon: FiServer },
      { name: "RESTful API design", icon: FiCode },
      { name: "SQL", icon: FiDatabase },
    ],
  },
  {
    label: "Platform Work",
    items: [
      { name: "Bluetooth/iBeacon", icon: FiWifi },
      { name: "Location services", icon: FiSmartphone },
      { name: "Push notifications", icon: FiSmartphone },
      { name: "Offline-first architecture", icon: FiLayers },
      { name: "Cloud data warehousing", icon: FiDatabase },
      { name: "Mobile analytics platforms", icon: FiBarChart2 },
      { name: "Remote config", icon: FiTool },
      { name: "Feature flagging", icon: FiGitBranch },
    ],
  },
  {
    label: "Automation & Integrations",
    items: [
      { name: "LLM API integrations", icon: FiCpu },
      { name: "AI-assisted content pipelines", icon: FiZap },
      { name: "Agentic workflows", icon: FiTool },
      { name: "Payments APIs", icon: FiServer },
      { name: "Booking platforms", icon: FiLayers },
      { name: "Email infrastructure", icon: FiCode },
      { name: "Customer acquisition tooling", icon: FiBarChart2 },
      { name: "App Store and Google Play releases", icon: FiGitBranch },
    ],
  },
];

const experienceHighlights = [
  "Product rearchitecture",
  "Unified analytics layer",
  "Localization and bulk content tooling",
  "AI-assisted editorial workflows",
  "Store-compliant integrations",
];

const getSystemTheme = () => {
  if (typeof window === "undefined") {
    return "light";
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

function App() {
  const [theme, setTheme] = useState(getSystemTheme);
  const isDark = theme === "dark";

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemThemeChange = (event) => {
      setTheme(event.matches ? "dark" : "light");
    };

    mediaQuery.addEventListener("change", handleSystemThemeChange);

    return () => {
      mediaQuery.removeEventListener("change", handleSystemThemeChange);
    };
  }, []);

  return (
    <main className="page-shell">
      <button
        className="theme-toggle"
        type="button"
        aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
        onClick={() => setTheme(isDark ? "light" : "dark")}
      >
        {isDark ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
      </button>

      <section className="intro" aria-labelledby="intro-heading">
        <img className="portrait" src={mattImage} alt="Matt Ellison" />
        <p className="availability">Software Engineer · Mobile Applications</p>
        <h1 id="intro-heading">Matt Ellison</h1>
        <p className="title">Software Engineer</p>
        <p className="intro-copy">
          Software engineer with seven years of experience building a location-based
          audio content platform. I work hands-on across iOS, Android, backend
          services, analytics infrastructure, and internal tools, turning open-ended
          product goals into concrete, shippable work.
        </p>
        <div className="intro-links" aria-label="Contact and social links">
          <a href="https://github.com/MattEllison95"><FiGithub /> GitHub</a>
          <a href="https://www.linkedin.com/in/matt-ellison-835a01b9/"><FiLinkedin /> LinkedIn</a>
        </div>
      </section>

      <section className="resume-section" aria-labelledby="experience-heading">
        <h2 id="experience-heading">Experience</h2>
        <article className="resume-card">
          <div className="card-heading">
            <img className="logo-contain" src={travelStorysLogo} alt="TravelStorysGPS logo" />
            <div>
              <h3>TravelStorysGPS, LLC</h3>
              <p>Technical Team Lead · Remote</p>
            </div>
            <span>Nov 2017 - Present</span>
          </div>
          <p className="experience-summary">
            Hands-on engineer on a two-person engineering team building a
            location-based audio content platform. My work spans native iOS and
            Android apps, backend services, an internal CMS, analytics
            infrastructure, and customer-facing web properties.
          </p>
          <p className="experience-summary secondary">
            I take features from early product conversations through public release,
            including a major rearchitecture from single-purpose audio player to
            broader engagement platform. I built the analytics setup now used for
            product decisions, designed content and localization tooling that turns
            week-long manual work into a single session, and added AI-assisted
            workflows that reduce editorial overhead.
          </p>
          <p className="experience-summary secondary">
            I also own third-party integrations across payments, booking, email, and
            customer acquisition tooling, coordinate with QA, help scope sprint work,
            and manage App Store and Google Play releases.
          </p>
          <div className="highlight-list" aria-label="Experience highlights">
            {experienceHighlights.map((highlight) => (
              <span key={highlight}>{highlight}</span>
            ))}
          </div>
        </article>
      </section>

      <section className="resume-section" aria-labelledby="education-heading">
        <h2 id="education-heading">Education</h2>
        <article className="resume-card">
          <div className="card-heading">
            <img className="logo-contain wide-logo" src={uccsLogo} alt="UCCS logo" />
            <div>
              <h3>University of Colorado Colorado Springs</h3>
              <p>Bachelor of Innovation, Game Design and Development</p>
              <p>Minor in Computer Science</p>
            </div>
            <span>Fall 2015 - Spring 2019</span>
          </div>
          <a className="education-link" href="https://innovation.uccs.edu/about/faq">
            What is a Bachelor of Innovation?
          </a>
        </article>
      </section>

      <section className="resume-section" aria-labelledby="skills-heading">
        <h2 id="skills-heading">Skills</h2>
        <div className="skill-summary">
          {skillCategories.map((category) => (
            <article className="skill-row" key={category.label}>
              <h3>{category.label}</h3>
              <div className="skill-pills">
                {category.items.map((skill) => (
                  <span className="skill-pill" key={skill.name}>
                    <skill.icon aria-hidden="true" />
                    {skill.name}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer>
        <span>Copyright &copy; 2026 Matt Ellison</span>
      </footer>
    </main>
  );
}

export default App;
