// src/components/Home.jsx
import React, { useEffect, useRef, useState } from "react";

import "./Home.css";
import "./Stats.css";
import "./About.css";
import "./Projects.css";
import "./Contact.css";

const projectsData = [
  
 
  {
    title: "CO PO Attainment Calculator",
    tags: ["Html", "Css", "Javascript"],
    image: `${process.env.PUBLIC_URL}/co-po.png`,
    github: "",
    live: "/",
  },
  {
    title: "Premier System Controls",
    tags: ["React", "CSS3", "Javascript"],
    image: `${process.env.PUBLIC_URL}/premier.png`,
    github: "",
    live: "/",
  },
  {
    title: "Vendor Medical Trading W.L.L",
    tags: ["HTML", "CSS", "JavaScript"],
    image: `${process.env.PUBLIC_URL}/project5.png`,
    github: "",
    live: "",
  },
  {
    title: "Orbit Telecommunications",
    tags: ["React", "Tailwind", "API"],
    image: `${process.env.PUBLIC_URL}/orbit.png`,
    github: "",
    live: "",
  },
  {
    title: "Internal Mark Assessment System",
    tags: ["React", "Node.js", "MongoDB"],
    image: `${process.env.PUBLIC_URL}/project1.png`,
    github: "",
    live: "/",
  },
  {
    title: "Habit Tracker",
    tags: ["HTML", "CSS"],
    image: `${process.env.PUBLIC_URL}/habit.png`,
    github: "",
    live: "/",
  },
   {
    title: "Televizy — TV Show Popularity Analysis",
    tags: ["Python", "Django", "Charts"],
    image: `${process.env.PUBLIC_URL}/project2.png`,
    github: "",
    live: "/",
  },
];

const Home = () => {
  const countersRef = useRef([]);
  const [activeTab, setActiveTab] = useState("skills");
  const [navScrolled, setNavScrolled] = useState(false);

  // ── Multi-role typewriter ──
  const roles = ["Web Developer", "Software Engineer", "UI/UX Designer"];
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  /* ── Typewriter loop ── */
  useEffect(() => {
    const currentRole = roles[roleIndex];

    if (isPaused) {
      const t = setTimeout(() => { setIsPaused(false); setIsDeleting(true); }, 1800);
      return () => clearTimeout(t);
    }
    if (isDeleting) {
      if (displayText === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
        return;
      }
      const t = setTimeout(() => setDisplayText((p) => p.slice(0, -1)), 55);
      return () => clearTimeout(t);
    }
    if (displayText === currentRole) {
      setIsPaused(true);
      return;
    }
    const t = setTimeout(
      () => setDisplayText(currentRole.slice(0, displayText.length + 1)),
      110
    );
    return () => clearTimeout(t);
  }, [displayText, roleIndex, isDeleting, isPaused]);

  /* ── Scroll effects ── */
  useEffect(() => {
    // Navbar scroll state
    const handleScroll = () => setNavScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);

    // Scroll reveal
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  /* ── Counter animation ── */
  useEffect(() => {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const counter = entry.target;
          const target = Number(counter.dataset.target);
          let current = 0;
          const increment = target / 80;
          const animate = () => {
            current += increment;
            if (current < target) {
              counter.innerText = Math.ceil(current);
              requestAnimationFrame(animate);
            } else {
              counter.innerText = target;
            }
          };
          animate();
          counterObserver.unobserve(counter);
        });
      },
      { threshold: 0.5 }
    );
    countersRef.current.forEach((el) => el && counterObserver.observe(el));
    return () => counterObserver.disconnect();
  }, []);

  return (
    <div className="home-container">

      {/* ── Ambient orbs ── */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      {/* ════════════════════════════════
          NAVBAR
          ════════════════════════════════ */}
      <nav className={`navbar ${navScrolled ? "scrolled" : ""}`}>
        <div className="logo">
          <img src={`${process.env.PUBLIC_URL}/logo.png`} alt="Logo" className="logo-img" />
        </div>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* ════════════════════════════════
          HERO
          ════════════════════════════════ */}
      <section className="hero">
        <div className="hero-left">
          <div className="hero-eyebrow">Available for opportunities</div>

          <h1 className="animated-gradient">Hi, I'm <br></br>Alnna Anto C</h1>

          <div className="typing-wrapper">
            <span className="typing-text">{displayText}</span>
            <span className="typing-cursor" />
          </div>

          <p className="hero-para">
            I craft high-performance, visually refined digital experiences.<br />
            Full-stack engineer specialising in modern web technologies.
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="btn contact-btn">Get in Touch</a>
            <a
              href={`${process.env.PUBLIC_URL}/cv.pdf`}
              download
              className="btn cv-btn"
            >
              Download CV
            </a>
          </div>
        </div>

        <div className="hero-right">
          <span className="hero-badge hero-badge-1">⚡ MERN Stack</span>
          <span className="hero-badge hero-badge-2">☁ Azure Certified</span>
          <span className="hero-badge hero-badge-3">🐍 Python / Django</span>
          <img
            src={`${process.env.PUBLIC_URL}/pro.png`}
            alt="Profile"
            className="profile-pic"
          />
        </div>

        <div className="scroll-indicator">
          <div className="scroll-line" />
          <span>Scroll</span>
        </div>
      </section>

      {/* ════════════════════════════════
          STATS
          ════════════════════════════════ */}
      <section className="stats-section">
        <div className="stats-container reveal">

          <div className="stat-item">
            <h3>
              <span ref={(el) => (countersRef.current[0] = el)} data-target="15">0</span>+
            </h3>
            <p>Projects</p>
          </div>

          <div className="stat-item">
            <h3>
              ~<span ref={(el) => (countersRef.current[1] = el)} data-target="5">0</span>
            </h3>
            <p>Published</p>
          </div>

          <div className="stat-item">
            <h3>
              <span ref={(el) => (countersRef.current[2] = el)} data-target="3">0</span>
            </h3>
            <p>Live Projects</p>
          </div>

          <div className="stat-item">
            <h3>
              <span ref={(el) => (countersRef.current[3] = el)} data-target="3">0</span>+
            </h3>
            <p>Years Exp.</p>
          </div>

        </div>
      </section>

      {/* ════════════════════════════════
          ABOUT
          ════════════════════════════════ */}
      <section className="about-section" id="about">
        <div className="about-container">

          <div className="about-image reveal">
            <div className="about-image-wrap">
              <img src={`${process.env.PUBLIC_URL}/abt.png`} alt="Workspace" />
              <div className="about-float-tag">
                <strong>2+</strong>
                <span>Years Experience</span>
              </div>
            </div>
          </div>

          <div className="about-content reveal reveal-delay-2">
            <span className="section-label">// about me</span>
            <h2>Engineer. Builder.<br />Problem Solver.</h2>

            <p className="about-summary">
              Entry-level software engineer with a strong grounding in full-stack development,
              spanning JavaScript, Python, MERN, and Django. Experienced in building academic
              web solutions, managing databases, and working with cloud fundamentals. Brings a
              structured problem-solving mindset, high adaptability, and a proactive approach
              to modern engineering environments.
            </p>

            <div className="about-tabs">
              {["skills", "education", "certifications", "experience"].map((tab) => (
                <span
                  key={tab}
                  className={activeTab === tab ? "active" : ""}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </span>
              ))}
            </div>

            <div className="about-tab-content">
              {activeTab === "skills" && (
                <ul>
                  <li>JavaScript, Python</li>
                  <li>React, Node, MongoDB, Express (MERN)</li>
                  <li>HTML5 & CSS3</li>
                  <li>MySQL &amp; Database Design</li>
                  <li>Git &amp; GitHub</li>
                  <li>Azure, Docker, CI/CD, Kubernetes</li>
                  <li>AI &amp; Machine Learning Fundamentals</li>
                  <li>VSCode, PyCharm</li>
                </ul>
              )}
              {activeTab === "education" && (
                <ul>
                  <li>Master of Computer Applications (MCA)</li>
                  <li>Bachelor of Science in Mathematics (B.Sc)</li>
                </ul>
              )}
              {activeTab === "certifications" && (
                <ul>
                  <li>IBM Full-Stack JavaScript Developer Professional Certificate</li>
                  <li>Microsoft Certified: Azure Fundamentals (AZ-900)</li>
                  <li>Python Django Training — Riss Technologies</li>
                </ul>
              )}
              {activeTab === "experience" && (
                <ul>
                  <li>Software Engineer — DTS Qatar, Doha, Qatar</li>
                  <li>Assistant Professor — DCSMAT, Vagamon, Kerala, India</li>
                  <li>Web Developer — Freelancer, India</li>
                </ul>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* ════════════════════════════════
          PROJECTS
          ════════════════════════════════ */}
      <section className="projects-section" id="projects">
        <div className="projects-header reveal">
          <span className="section-label" style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#00c8ff", opacity: 0.8 }}>
            // selected work
          </span>
          <h2 className="projects-heading">Projects</h2>
          <p className="projects-subheading">
            A selection of real-world applications built across academic, commercial, and personal domains.
          </p>
        </div>

        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <div className={`project-card reveal reveal-delay-${(index % 3) + 1}`} key={index}>
              <span className="project-number">0{index + 1}</span>
              <img src={project.image} alt={project.title} />

              <div className="project-overlay">
                <a href={project.github || "#"} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <i className="fab fa-github"></i>
                </a>
                <a href={project.live || "#"} target="_blank" rel="noreferrer" aria-label="Live">
                  <i className="fas fa-arrow-up-right-from-square"></i>
                </a>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <div className="project-tags">
                {project.tags.map((tag, i) => (
                  <span className="project-tag" key={i}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════
          CONTACT
          ════════════════════════════════ */}
      <section className="contact-section" id="contact">
        <div className="contact-container">

          {/* Left */}
          <div className="contact-left reveal">
            <span className="section-label" style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#00c8ff", opacity: 0.8, display: "block", marginBottom: "14px" }}>
              // get in touch
            </span>
            <h2>Let's Build<br />Something Great</h2>
            <p>
              Open to projects and full-time opportunities. Let's discuss
              how I can bring value to your next engineering initiative.
            </p>

            <div className="contact-info">
              <div className="contact-info-item">
                <div className="contact-info-icon"><i className="fas fa-envelope"></i></div>
                <p>alnnaofficial25@gmail.com</p>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon"><i className="fas fa-map-marker-alt"></i></div>
                <p>Doha, Qatar</p>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon"><i className="fas fa-phone"></i></div>
                <p>+974 3077 3196</p>
              </div>
            </div>

            <div className="contact-socials">
              <a href="https://github.com/AlnnaAntoC" target="_blank" rel="noreferrer" aria-label="GitHub">
                <i className="fab fa-github"></i>
              </a>
              <a href="www.linkedin.com/in/alnna-anto-c-645099221" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>

          {/* Right — Form */}
          <div className="contact-right reveal reveal-delay-2">
            <div className="contact-form-container">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.target;
                  const name = form.name.value;
                  const subject = form.subject.value;
                  const message = form.message.value;
                  const whatsappNumber = "97430773196";
                  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                    `Name: ${name}\nSubject: ${subject}\nMessage: ${message}`
                  )}`;
                  window.open(whatsappURL, "_blank");
                }}
              >
                <input type="text" name="name" placeholder="Your Name" required />
                <input type="email" name="mail" placeholder="Email Address" required />
                <input type="text" name="subject" placeholder="Subject" required />
                <textarea name="message" placeholder="Your Message" rows="5" required></textarea>
                <button type="submit" className="whatsapp-btn">
                  <i className="fab fa-whatsapp"></i> Send via WhatsApp
                </button>
              </form>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Home;
