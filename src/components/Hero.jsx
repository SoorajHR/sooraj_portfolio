import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import me from "../assets/me.png";
import { portfolio } from "../data/portfolioData";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container heroGrid">
        <motion.div
          className="heroLeft"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <p className="kicker">
            {portfolio.role} • {portfolio.location}
          </p>

          <h1 className="heroTitle">
            Hi, I’m <span className="grad">{portfolio.name}</span>
          </h1>

          <p className="heroSub">
            MCA Graduate (7.82 CGPA). Working as a Full Stack Developer Intern
            at <b>Hollas Global Tech</b> from Jan 2026. I build clean,
            responsive web apps with a professional UI.
          </p>

          <div className="heroBtns">
            <button
              className="btn"
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              View Projects
            </button>
            <button
              className="btn btnGhost"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Contact
            </button>
          </div>

          <div className="iconsRow">
            <a
              className="icon"
              href={portfolio.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="github"
            >
              <FaGithub />
            </a>
            <a
              className="icon"
              href={portfolio.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="linkedin"
            >
              <FaLinkedin />
            </a>
            <a
              className="icon"
              href={`mailto:${portfolio.email}`}
              aria-label="email"
            >
              <FaEnvelope />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="heroRight"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <div className="profileCard">
            <div className="avatarRing">
              <img className="avatar" src={me} alt="Sooraj profile" />
            </div>

            <div className="stats">
              {portfolio.highlights.map((x) => (
                <div className="stat" key={x.k}>
                  <div className="statV">{x.v}</div>
                  <div className="statK">{x.k}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
