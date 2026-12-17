import { useSearchParams } from "react-router-dom";
import { MAIL } from "../data.js";

export default function Contact() {
  const [params] = useSearchParams();
  const subject = params.get("sujet") || "";
  const send = (e) => {
    e.preventDefault();
    const d = new FormData(e.target);
    const body = `Nom : ${d.get("nom")}\nE-mail : ${d.get("email")}\n\n${d.get("message")}`;
    window.location.href = `mailto:${MAIL}?subject=${encodeURIComponent(d.get("sujet"))}&body=${encodeURIComponent(body)}`;
  };
  return (
    <section className="alt contact">
      <h2>Parlez-nous de votre voyage</h2>
      <form className="form" onSubmit={send} key={subject}>
        <label>Nom<input name="nom" required /></label>
        <label>E-mail<input name="email" type="email" required /></label>
        <label>Sujet<input name="sujet" defaultValue={subject} required /></label>
        <label>Message<textarea name="message" rows="5" placeholder="Dates, nombre de personnes, envies" required /></label>
        <button className="btn" type="submit">Préparer l’e-mail</button>
      </form>
    </section>
  );
}
