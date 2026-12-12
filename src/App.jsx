import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import "./App.css";

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
      <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.71-1.49-2.48-.28-5.08-1.24-5.08-5.53 0-1.22.44-2.21 1.16-2.99-.12-.28-.5-1.42.11-2.95 0 0 .95-.3 3.08 1.14a10.7 10.7 0 0 1 5.6 0c2.13-1.44 3.08-1.14 3.08-1.14.61 1.53.23 2.67.11 2.95.72.78 1.16 1.77 1.16 2.99 0 4.3-2.6 5.24-5.09 5.52.4.35.76 1.03.76 2.08v3.07c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52C22 2.68 21.31 2 20.45 2ZM7.93 18.6H4.96V9.03h2.97v9.57ZM6.44 7.72a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.16 10.88h-2.97v-4.65c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.32V9.03h2.85v1.31h.04c.4-.75 1.37-1.55 2.82-1.55 3.01 0 3.57 1.98 3.57 4.55v5.26Z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function ArrowIcon({ color = "#b5ff3d" }) {
  return (
    <svg viewBox="0 0 18 22" width="18" height="22">
      <path d="M2 1v17l4.5-4.2 3.2 6 2.6-1.4-3.3-5.8H16L2 1Z" fill={color} stroke="#080908" strokeWidth="1" />
    </svg>
  );
}

const arrowColors = ["#b5ff3d", "#ff6b9d", "#6ee7ff", "#c49bff", "#ffbd59", "#7dffa8"];

function TypingText({ text, className = "", delay = 40, as: Tag = "span", cursor = true }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    setCount(0);
    setStarted(false);

    if (reduceMotion) {
      setCount(text.length);
      setStarted(true);
      return;
    }

    const timer = setTimeout(() => setStarted(true), 300);
    return () => clearTimeout(timer);
  }, [text, reduceMotion]);

  useEffect(() => {
    if (!started || reduceMotion || count >= text.length) return;

    const timer = setTimeout(() => {
      setCount((value) => Math.min(value + 1, text.length));
    }, delay);

    return () => clearTimeout(timer);
  }, [started, count, text, delay, reduceMotion]);

  const color = arrowColors[className.length % arrowColors.length];

  return (
    <Tag className={`typing-text ${className}`}>
      {text.split("").map((character, index) => (
        <span key={index} className="typed-character">
          {index < count ? character : ""}
        </span>
      ))}
      {cursor && started && count < text.length && (
        <span className="typing-arrow">
          <ArrowIcon color={color} />
        </span>
      )}
    </Tag>
  );
}

function CursorSwarm() {
  const reduceMotion = useReducedMotion();
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const update = () => setMobile(window.innerWidth <= 750);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  if (reduceMotion) return null;

  return (
    <div className="cursor-swarm" aria-hidden="true">
      {arrowColors.slice(0, mobile ? 2 : 6).map((color, index) => (
        <motion.div
          className="swarm-cursor"
          key={color}
          style={{ "--cursor-color": color }}
          animate={{
            x: [`${(index * 17) % 85}vw`, `${(index * 29 + 10) % 85}vw`, `${(index * 13 + 35) % 85}vw`, `${(index * 17) % 85}vw`],
            y: [`${(index * 23) % 75}vh`, `${(index * 11 + 18) % 75}vh`, `${(index * 29 + 9) % 75}vh`, `${(index * 23) % 75}vh`],
            opacity: [0, 0.85, 0.85, 0],
          }}
          transition={{ duration: 15 + index * 2, delay: index * 0.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowIcon color={color} />
        </motion.div>
      ))}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const skills = ["C++", "Python", "HTML", "CSS", "JavaScript", "AWS"];

  const navigation = [
    ["Home", "home"],
    ["About", "about"],
    ["Skills", "skills"],
    ["Projects", "projects"],
    ["Education", "education"],
    ["Certificates", "certificates"],
    ["Contact", "contact"],
  ];

  const projects = [
    {
      number: "01",
      name: "Water Reminder App",
      description: "A smart application designed to help users maintain healthy hydration habits through timely reminders.",
      tech: "Application Development",
    },
    {
      number: "02",
      name: "AI Hospital Queue Predictor",
      description: "An intelligent concept that predicts hospital waiting times and helps improve patient queue management.",
      tech: "AI / Machine Learning",
    },
    {
      number: "03",
      name: "Fitness Activity App",
      description: "A fitness-focused application for tracking activities and encouraging healthy daily routines.",
      tech: "Web Development",
    },
  ];

  const certificates = [
    {
      number: "01",
      title: "Software Engineering",
      organization: "Saylor University",
      date: "October 31, 2026",
      image: "/certificates/software-engineering.jpeg",
    },
    {
      number: "02",
      title: "C++ Programming",
      organization: "Saylor University",
      date: "October 28, 2026",
      image: "/certificates/cpp-programming.jpeg",
    },
    {
      number: "03",
      title: "Automation Essentials Developer",
      organization: "Automation Anywhere",
      date: "September 27, 2026",
      image: "/certificates/automation-anywhere.jpeg",
    },
    {
      number: "04",
      title: "Introduction to Python",
      organization: "Saylor University",
      date: "August 26, 2026",
      image: "/certificates/python.jpeg",
    },
    {
      number: "05",
      title: "Elementary Data Structures",
      organization: "Saylor University",
      date: "October 29, 2026",
      image: "/certificates/data-structures.jpeg",
    },
  ];

  useEffect(() => {
    const sections = navigation
      .map(([, id]) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visible[0]) setActiveSection(visible[0].target.id);
    }, {
      rootMargin: "-25% 0px -55% 0px",
      threshold: [0, 0.2, 0.5],
    });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedCertificate ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedCertificate]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedCertificate(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleContactSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    const name = form.get("name");
    const email = form.get("email");
    const subject = form.get("subject");
    const message = form.get("message");

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    window.location.href = `mailto:ft.kavx@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      <CursorSwarm />

      <nav className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          KAVIARASAN<span>.</span>S
        </a>

        <button
          className={`mobile-menu-button ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>

        <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          {navigation.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeSection === id ? "active" : ""}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
        </div>

        <a href="#contact" className="nav-button" onClick={closeMenu}>
          Let's Talk <span>↗</span>
        </a>
      </nav>

      <section id="home" className="hero section">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="availability">
            <span className="status-dot" />
            AVAILABLE FOR OPPORTUNITIES
          </div>

          <p className="hero-small">HELLO, I'M</p>

          <h1 className="hero-name">
            <TypingText text="Kaviarasan.S" className="hero-typing" delay={100} />
          </h1>

          <h2>
            <TypingText text="Aspiring Software Engineer" className="hero-role" delay={55} />
          </h2>

          <p className="hero-description">
            B.Tech Information Technology student focused on building
            software solutions, exploring AWS cloud technologies and
            developing practical applications that solve real-world problems.
          </p>

          <div className="hero-tags">
            <span>⌘ Software Development</span>
            <span>☁ AWS Cloud</span>
            <span>&lt;/&gt; Programming</span>
          </div>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">Explore My Work <span>↗</span></a>
            <a href="/resume.png" target="_blank" rel="noreferrer" className="secondary-button">↓ View Resume</a>
          </div>

          <div className="social-links">
            <span>FIND ME ONLINE</span>
            <a href="https://github.com/kavi-arasan23" target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
            <a href="https://www.linkedin.com/in/kavi-arasan-1aa038383/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
            <a href="mailto:ft.kavx@gmail.com" aria-label="Email"><EmailIcon /></a>
          </div>
        </motion.div>

        <motion.div
          className="hero-image-container code-window"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="code-header">
            <div className="window-dots"><span /><span /><span /></div>
            <p>KAVIARASAN / DEVELOPMENT_WORKSPACE</p>
            <span className="live-status">● LIVE</span>
          </div>

          <div className="code-file"><span>›_</span> portfolio.py</div>

          <div className="code-content">
            <p><span>01</span> <b>class</b> <i>Developer</i>:</p>
            <p><span>02</span> &nbsp;&nbsp; <b>def</b> __init__(self):</p>
            <p><span>03</span> &nbsp;&nbsp;&nbsp;&nbsp; self.name = <em>"Kaviarasan.S"</em></p>
            <p><span>04</span> &nbsp;&nbsp;&nbsp;&nbsp; self.role = <em>"Software Engineer"</em></p>
            <p><span>05</span> &nbsp;&nbsp;&nbsp;&nbsp; self.focus = [</p>
            <p><span>06</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <em>"C++"</em>,</p>
            <p><span>07</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <em>"Python"</em>,</p>
            <p><span>08</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <em>"AWS Cloud"</em>,</p>
            <p><span>09</span> &nbsp;&nbsp;&nbsp;&nbsp; ]</p>
            <p className="code-highlight"><span>10</span> &nbsp;&nbsp; return <i>build_future()</i></p>
          </div>

          <div className="code-footer">
            <span>PYTHON</span>
            <span>✳ BUILDING IN PUBLIC</span>
          </div>

          <div className="floating-label label-top"><span className="status-dot" /> SOFTWARE DEVELOPER</div>
          <div className="floating-label label-bottom">☁ AWS CLOUD</div>
        </motion.div>
      </section>

      <section id="about" className="section about-section">
        <p className="section-label">01 / ABOUT ME</p>
        <h2 className="section-title">
          <TypingText text="Turning ideas into digital reality." className="about-typing" />
        </h2>

        <div className="about-grid">
          <p className="about-text">
            I'm Kaviarasan.S, an Information Technology student at
            Meenakshi College of Engineering, Chennai. I enjoy exploring
            programming, web technologies and cloud computing. My goal is
            to become a skilled software engineer and grow into a DevOps
            professional.
          </p>

          <div className="about-card">
            <span className="text-icon">&lt;/&gt;</span>
            <h3>Developer</h3>
            <p>Learning and building modern digital solutions.</p>
          </div>

          <div className="about-card">
            <span className="text-icon">☁</span>
            <h3>Cloud Enthusiast</h3>
            <p>Exploring AWS and cloud infrastructure.</p>
          </div>
        </div>
      </section>

      <section id="skills" className="section">
        <p className="section-label">02 / MY EXPERTISE</p>
        <h2 className="section-title">
          <TypingText text="Technologies I work with." className="skills-typing" />
        </h2>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              className="skill-card"
              key={skill}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <span className="text-icon">&gt;_</span>
              <h3>{skill}</h3>
              <span>TECHNOLOGY</span>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="projects" className="section">
        <p className="section-label">03 / SELECTED WORK</p>
        <h2 className="section-title">
          <TypingText text="Projects & experiments." className="projects-typing" />
        </h2>

        <div className="projects-grid">
          {projects.map((project) => (
            <motion.div
              className="project-card"
              key={project.number}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <div className="project-top"><span>{project.number}</span><span>↗</span></div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="project-tech">{project.tech}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="education" className="section education-section">
        <p className="section-label">04 / EDUCATION</p>
        <h2 className="section-title">
          <TypingText text="My academic journey." className="education-typing" />
        </h2>

        <div className="education-card">
          <span className="education-year">CURRENTLY PURSUING</span>
          <h3>B.Tech Information Technology</h3>
          <p>Meenakshi College of Engineering</p>
          <p>Chennai, Tamil Nadu</p>
        </div>
      </section>

      {/* CERTIFICATES */}

      <section id="certificates" className="section certificates-section">
        <p className="section-label">05 / ACHIEVEMENTS</p>

        <h2 className="section-title">
          <TypingText text="Certifications & achievements." className="certificates-typing" />
        </h2>

        <p className="certificate-description">
          A collection of my certifications, technical learning and achievements.
        </p>

        <div className="certificates-grid">
          {certificates.map((certificate) => (
            <motion.div
              className="certificate-card"
              key={certificate.number}
              whileHover={{ y: -7 }}
            >
              <button
                className="certificate-preview"
                onClick={() => setSelectedCertificate(certificate)}
                aria-label={`View ${certificate.title} certificate`}
              >
                <img
                  src={certificate.image}
                  alt={`${certificate.title} certificate`}
                  loading="lazy"
                />
              </button>

              <div className="certificate-details">
                <span className="certificate-label">CERTIFICATION {certificate.number}</span>
                <h3>{certificate.title}</h3>
                <p>{certificate.organization}</p>
                <span className="certificate-date">{certificate.date}</span>

                <button
                  className="certificate-button"
                  onClick={() => setSelectedCertificate(certificate)}
                >
                  View Certificate ↗
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CERTIFICATE POPUP */}

      {selectedCertificate && (
        <div
          className="certificate-modal"
          onClick={() => setSelectedCertificate(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Certificate preview"
        >
          <button
            className="certificate-close"
            onClick={() => setSelectedCertificate(null)}
            aria-label="Close certificate"
          >
            ×
          </button>

          <div
            className="certificate-modal-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedCertificate.image}
              alt={`${selectedCertificate.title} certificate`}
            />

            <a
              href={selectedCertificate.image}
              target="_blank"
              rel="noreferrer"
              className="certificate-button"
            >
              Open Original Image ↗
            </a>
          </div>
        </div>
      )}

      <section id="contact" className="section contact-section">
        <p className="section-label">06 / GET IN TOUCH</p>
        <h2 className="contact-title">
          <TypingText text="Let's Work Together." className="contact-typing" delay={50} />
        </h2>

        <p className="contact-subtitle">
          Have an opportunity or interesting project? I'd love to hear from you.
        </p>

        <div className="contact-grid">
          <div className="contact-info">
            <h3>Let's Connect</h3>
            <p>
              I'm interested in software development, cloud technologies
              and collaborative projects.
            </p>

            <a href="mailto:ft.kavx@gmail.com" className="contact-info-card">
              <EmailIcon />
              <div><span>Email</span><strong>ft.kavx@gmail.com</strong></div>
              <span>↗</span>
            </a>

            <div className="contact-info-card">
              <span className="contact-symbol">⌖</span>
              <div><span>Location</span><strong>Chennai, Tamil Nadu, India</strong></div>
            </div>

            <div className="contact-socials">
              <a href="https://github.com/kavi-arasan23" target="_blank" rel="noreferrer"><GithubIcon /></a>
              <a href="https://www.linkedin.com/in/kavi-arasan-1aa038383/" target="_blank" rel="noreferrer"><LinkedinIcon /></a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleContactSubmit}>
            <h3>Send Me a Message</h3>

            <label htmlFor="name">Your Name</label>
            <input id="name" name="name" type="text" placeholder="Enter your name" required />

            <label htmlFor="email">Your Email</label>
            <input id="email" name="email" type="email" placeholder="Enter your email" required />

            <label htmlFor="subject">Subject</label>
            <input id="subject" name="subject" type="text" placeholder="What is this about?" required />

            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" placeholder="Write your message..." rows="5" required />

            <button type="submit" className="primary-button">
              Send Message <span>↗</span>
            </button>

            <p className="form-note">Your email app will open to send the message.</p>
          </form>
        </div>
      </section>

      <footer className="footer">
        <a href="#home" className="logo">KAVIARASAN<span>.</span>S</a>
        <p>Designed & built by Kaviarasan.S © 2026</p>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;