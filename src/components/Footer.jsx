import { portfolio } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footerInner">
        <span className="muted">
          © {new Date().getFullYear()} {portfolio.name}
        </span>
        <span className="muted">Built with React + Vite</span>
      </div>
    </footer>
  );
}
