import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import Section from "./Section";
import { portfolio } from "../data/portfolioData";

export default function Projects() {
  return (
    <Section id="projects" title="Projects" subtitle="Selected work">
      <div className="grid3">
        {portfolio.projects.map((p, i) => (
          <motion.article
            key={p.title}
            className="project"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            whileHover={{ y: -4 }}
          >
            <h3 className="projectTitle">{p.title}</h3>
            <p className="muted" style={{ lineHeight: 1.7 }}>
              {p.desc}
            </p>

            <div className="chips" style={{ marginTop: 12 }}>
              {p.tech.map((t) => (
                <span className="chip" key={t}>
                  {t}
                </span>
              ))}
            </div>

            <div className="pLinks">
              {p.github ? (
                <a
                  className="linkBtn"
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGithub /> GitHub
                </a>
              ) : (
                <span className="miniMuted">Add GitHub link</span>
              )}

              {p.live ? (
                <a
                  className="linkBtn"
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaExternalLinkAlt /> Live
                </a>
              ) : (
                <span className="miniMuted">Add Live link</span>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
