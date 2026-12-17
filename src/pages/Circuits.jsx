import { Link, useSearchParams } from "react-router-dom";
import Filters from "../components/Filters.jsx";
import { CIRCUITS, slug } from "../data.js";

export default function Circuits() {
  const [params, setParams] = useSearchParams();
  const theme = params.get("theme") || "";
  const region = params.get("region") || "";
  const found = CIRCUITS.filter(([, t, r]) => (!theme || t === theme) && (!region || r === region));
  return (
    <section>
      <h2>Nos circuits</h2>
      <div className="search"><Filters theme={theme} region={region} onChange={(theme, region) => setParams({ theme, region })} /></div>
      {found.map(([name, t, r]) => (
        <div className="row" key={name}>
          <div><h3>{name}</h3><p>{t}, région {r}</p></div>
          <Link className="btn" to={`/circuits/${slug(name)}`}>Voir le circuit</Link>
        </div>
      ))}
      {!found.length && <p>Aucun circuit pour ce choix. <Link to="/contact?sujet=Circuit%20sur%20mesure">Demandez un circuit sur mesure</Link>.</p>}
    </section>
  );
}
