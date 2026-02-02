import { motion } from "framer-motion";
import Section from "./Section";
import { portfolio } from "../data/portfolioData";

export default function Experience() {
  const e = portfolio.experience;

  return (
    <Section id="experience" title="Experience" subtitle="Current role">
      <motion.div
        className="card"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
      >
        <div className="expTop">
          <div>
            <h3 className="cardTitle">{e.title}</h3>
            <p className="muted">
              {e.company} • {e.period}
            </p>
          </div>
        </div>

        <ul className="list">
          {e.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </motion.div>
    </Section>
  );
}
