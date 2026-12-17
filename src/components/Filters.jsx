import { THEMES, REGIONS } from "../data.js";

export default function Filters({ theme, region, onChange }) {
  return (
    <>
      <label>Thème
        <select value={theme} onChange={(e) => onChange(e.target.value, region)}>
          <option value="">Tous les thèmes</option>
          {THEMES.map(([t]) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label>Destination
        <select value={region} onChange={(e) => onChange(theme, e.target.value)}>
          <option value="">Toute l’île</option>
          {REGIONS.map((r) => <option key={r}>{r}</option>)}
        </select>
      </label>
    </>
  );
}
