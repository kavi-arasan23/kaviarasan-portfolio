import { motion } from "framer-motion";
import "./Certificates.css";

const certificates = [
  {
    title: "Software Engineering",
    organization: "Saylor University",
    date: "October 31, 2026",
    image: "/certificates/software-engineering.jpeg",
  },
  {
    title: "C++ Programming",
    organization: "Saylor University",
    date: "October 28, 2026",
    image: "/certificates/cpp-programming.jpeg",
  },
  {
    title: "Automation Essentials Developer",
    organization: "Automation Anywhere",
    date: "September 27, 2026",
    image: "/certificates/automation-anywhere.jpeg",
  },
  {
    title: "Introduction to Python",
    organization: "Saylor University",
    date: "August 26, 2026",
    image: "/certificates/python.jpeg",
  },
  {
    title: "Elementary Data Structures",
    organization: "Saylor University",
    date: "October 29, 2026",
    image: "/certificates/data-structures.jpeg",
  },
];

export default function Certificates() {
  return (
    <section id="certificates" className="section certificates-section">
      <p className="section-label">05 / ACHIEVEMENTS</p>

      <h2 className="section-title">
        My Certificates & Achievements.
      </h2>

      <p className="certificate-description">
        A collection of my certifications, technical learning and achievements.
      </p>

      <div className="certificates-grid">
        {certificates.map((certificate, index) => (
          <motion.article
            className="certificate-card"
            key={certificate.title}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <a
              href={certificate.image}
              target="_blank"
              rel="noreferrer"
              className="certificate-image-link"
            >
              <img
                src={certificate.image}
                alt={`${certificate.title} certificate`}
              />
              <span className="certificate-overlay">
                VIEW FULL CERTIFICATE ↗
              </span>
            </a>

            <div className="certificate-details">
              <span className="certificate-number">
                CERTIFICATION 0{index + 1}
              </span>

              <h3>{certificate.title}</h3>
              <p>{certificate.organization}</p>

              <span className="certificate-date">
                {certificate.date}
              </span>

              <a
                href={certificate.image}
                target="_blank"
                rel="noreferrer"
                className="certificate-button"
              >
                View Certificate ↗
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}