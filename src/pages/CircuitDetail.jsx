import { Link, useParams } from "react-router-dom";
import { CIRCUITS, slug } from "../data.js";
import { NotFound } from "./Other.jsx";

export default function CircuitDetail() {
  const { id } = useParams();
  const circuit = CIRCUITS.find(([name]) => slug(name) === id);
  if (!circuit) return <NotFound />;
  const [name, theme, region] = circuit;
  return (
    <section>
      <h2>{name}</h2>
      <p>{theme}, région {region}</p>
      <p>Durée, itinéraire jour par jour, prestations et photos : à compléter par l’agence.</p>
      <Link className="btn" to={`/contact?sujet=${encodeURIComponent("Devis : " + name)}`}>Demander un devis</Link>
    </section>
  );
}
