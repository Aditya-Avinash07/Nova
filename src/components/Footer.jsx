import logo from "../assets/logo.svg";

const COLUMNS = [
  {
    title: "Agency",
    links: ["Capabilities", "Method", "Work", "Careers"],
  },
  {
    title: "Writing",
    links: ["Evals in practice", "Retrieval notes", "Cost per task", "Changelog"],
  },
  {
    title: "Elsewhere",
    links: ["LinkedIn", "GitHub", "X", "Dribbble"],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__top">
          <div>
            <img className="footer__logo" src={logo} alt="Synthra" />
            <p className="footer__blurb">
              An AI agency for teams who have to answer for what the system does.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div className="footer__col" key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#top">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <span className="label label--onDark">© {new Date().getFullYear()} Synthra</span>
          <span className="label label--onDark">Mark extruded in real time with 3dsvg</span>
        </div>
      </div>
    </footer>
  );
}
