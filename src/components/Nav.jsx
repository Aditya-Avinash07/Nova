import { useEffect, useState } from "react";
// The tight crop, not the full lockup — the "AI AGENCY" line collapses to a
// smudge at nav height.
import logo from "../assets/logo-wordmark.svg";

const LINKS = [
  ["Capabilities", "#capabilities"],
  ["Engine", "#engine"],
  ["Work", "#work"],
  ["Contact", "#contact"],
];

export default function Nav() {
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav${stuck ? " is-stuck" : ""}`}>
      <a href="#top" aria-label="Synthra — home">
        <img className="nav__logo" src={logo} alt="Synthra" />
      </a>

      <div className="nav__links">
        {LINKS.map(([label, href]) => (
          <a key={href} className="nav__link" href={href}>
            {label}
          </a>
        ))}
      </div>

      <a className="btn btn--coral" href="#contact">
        Book a call
      </a>
    </nav>
  );
}
