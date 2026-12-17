import { Link } from "react-router-dom";

export default function Fleet({ cars }) {
  return (
    <div className="grid">
      {cars.map(([name, type, seats, extra]) => (
        <article className="car" key={name}>
          <h3>{name}</h3>
          <p>{type}, {seats} places, diesel</p>
          <p>{extra}</p>
          <Link className="btn" to={`/contact?sujet=${encodeURIComponent("Location : " + name)}`}>Demander ce véhicule</Link>
        </article>
      ))}
    </div>
  );
}
