import { motion } from "framer-motion";
import Section from "./Section";
import { portfolio } from "../data/portfolioData";

export default function About() {
  return (
    <Section id="about" title="About" subtitle="Simple summary">
      <div className="grid2">
        <motion.div
          className="card"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <h3 className="cardTitle">Profile</h3>
          {portfolio.about.map((p, i) => (
            <p
              className="muted"
              key={i}
              style={{ lineHeight: 1.75, marginTop: 10 }}
            >
              {p}
            </p>
          ))}
        </motion.div>

        <motion.div
          className="card"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.05 }}
        >
          <h3 className="cardTitle">Quick Details</h3>
          <div className="kv">
            <div>
              <span className="k">Location</span>
              <span className="v">{portfolio.location}</span>
            </div>
            <div>
              <span className="k">Email</span>
              <span className="v">{portfolio.email}</span>
            </div>
            <div>
              <span className="k">Role</span>
              <span className="v">{portfolio.role}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
