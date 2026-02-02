import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => {
        const v = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0),
          )[0];
        if (v?.target?.id) setActive(v.target.id);
      },
      { threshold: [0.25, 0.5], rootMargin: "-10% 0px -65% 0px" },
    );

    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <header className="nav">
      <div className="container navInner">
        <button className="brand" onClick={() => scrollToId("home")}>
          Sooraj<span className="dot">•</span>
        </button>

        <nav className="navLinks">
          {links.map((l) => (
            <button
              key={l.id}
              className={`navLink ${active === l.id ? "active" : ""}`}
              onClick={() => scrollToId(l.id)}
            >
              {l.label}
            </button>
          ))}
          <button className="btn btnSm" onClick={() => scrollToId("contact")}>
            Hire Me
          </button>
        </nav>

        <button
          className="menuBtn"
          onClick={() => setOpen((s) => !s)}
          aria-label="menu"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      <div className={`drawer ${open ? "open" : ""}`}>
        <div className="container drawerInner">
          {links.map((l) => (
            <button
              key={l.id}
              className={`drawerLink ${active === l.id ? "active" : ""}`}
              onClick={() => {
                scrollToId(l.id);
                setOpen(false);
              }}
            >
              {l.label}
            </button>
          ))}
          <button
            className="btn"
            onClick={() => {
              scrollToId("contact");
              setOpen(false);
            }}
          >
            Contact
          </button>
        </div>
      </div>
    </header>
  );
}
