import { Link, NavLink } from "react-router-dom";
import { TEL, MAIL } from "../data.js";

const LINKS = [["/", "Accueil"], ["/circuits", "Circuits"], ["/location", "Location"], ["/actualites", "Actualités"], ["/a-propos", "À propos"], ["/contact", "Contact"]];

export default function Layout({ children }) {
  return (
    <div className="mt">
      <header>
        <Link className="logo" to="/">Madagascar Touring</Link>
        <nav>{LINKS.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}</nav>
      </header>
      <main>{children}</main>
      <footer>
        <p>Lot AZ 200 AI Anosizato, enceinte Vitaplast, box 18, Antananarivo 102</p>
        <p><a href={`tel:${TEL}`}>+261 34 85 009 82</a>, <a href="tel:+261348699090">urgences +261 34 86 990 90</a></p>
        <p><a href={`mailto:${MAIL}`}>{MAIL}</a></p>
        <p><Link to="/mentions-legales">Mentions légales</Link></p>
        <p><a className="btn" href={`https://wa.me/${TEL.slice(1)}`} target="_blank" rel="noreferrer">Écrire sur WhatsApp</a></p>
      </footer>
    </div>
  );
}
