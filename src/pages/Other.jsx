import { Link } from "react-router-dom";
import Fleet from "../components/Fleet.jsx";
import { CARS, NEWS } from "../data.js";

export const Location = () => <section><h2>Location de voitures et de bus</h2><Fleet cars={CARS} /></section>;

export const About = () => (
  <section className="about">
    <h2>Une équipe d’ici</h2>
    <p>Madagascar Touring vous aide à préparer votre voyage à Madagascar. Nos guides, notre personnel et les propriétaires sont tous d’origine malgache, parlent français et anglais, et s’appuient sur des années d’expérience.</p>
  </section>
);

export const News = () => (
  <section>
    <h2>Actualités</h2>
    {NEWS.map(([title, text]) => <article className="row" key={title}><div><h3>{title}</h3><p>{text}</p></div></article>)}
  </section>
);

export const Legal = () => <section><h2>Mentions légales</h2><p>À compléter : raison sociale, numéros d’immatriculation, hébergeur, conditions de vente.</p></section>;

export const NotFound = () => <section><h2>Page introuvable</h2><Link className="btn" to="/">Retour à l’accueil</Link></section>;
