import { motion } from "framer-motion";
import Section from "./Section";
import { portfolio } from "../data/portfolioData";

export default function Skills() {
  return (
    <Section id="skills" title="Skills" subtitle="Core skills + tools">
      <div className="grid2">
        <motion.div
          className="card"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <h3 className="cardTitle">Primary</h3>
          <div className="chips">
            {portfolio.skills.primary.map((t) => (
              <span className="chip" key={t}>
                {t}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="card"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.05 }}
        >
          <h3 className="cardTitle">Tools</h3>
          <div className="chips">
            {portfolio.skills.tools.map((t) => (
              <span className="chip" key={t}>
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
