import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { useForm, ValidationError } from "@formspree/react";
import Section from "./Section";
import { portfolio } from "../data/portfolioData";

export default function Contact() {
  const [state, handleSubmit] = useForm("xqelgdrg"); // ✅ your real Formspree ID

  return (
    <Section id="contact" title="Contact" subtitle="Let’s connect">
      <div className="grid2">
        {/* LEFT: CONTACT INFO */}
        <motion.div
          className="card"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <h3 className="cardTitle">Reach me</h3>

          <a className="contactLink" href={`mailto:${portfolio.email}`}>
            <FaEnvelope /> {portfolio.email}
          </a>

          <a
            className="contactLink"
            href={portfolio.socials.github}
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub /> GitHub
          </a>

          <a
            className="contactLink"
            href={portfolio.socials.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin /> LinkedIn
          </a>
        </motion.div>

        {/* RIGHT: FORM */}
        <motion.div
          className="card"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.05 }}
        >
          <h3 className="cardTitle">Send a message</h3>

          {/* ✅ SUCCESS MESSAGE */}
          {state.succeeded && (
            <div className="notice ok">
              ✅ Thanks! Your message has been sent.
            </div>
          )}

          <form className="form" onSubmit={handleSubmit}>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Your Name"
              required
            />

            <input
              id="email"
              type="email"
              name="email"
              placeholder="Your Email"
              required
            />
            <ValidationError
              prefix="Email"
              field="email"
              errors={state.errors}
            />

            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Your Message"
              required
            />
            <ValidationError
              prefix="Message"
              field="message"
              errors={state.errors}
            />

            <button className="btn" type="submit" disabled={state.submitting}>
              {state.submitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </motion.div>
      </div>
    </Section>
  );
}
