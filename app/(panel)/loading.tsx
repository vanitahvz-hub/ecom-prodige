// Affiché tout de suite pendant qu'une page se charge.
export default function Loading() {
  return (
    <div className="page" aria-busy="true" aria-label="Chargement de la page">
      <div className="stack" style={{ gap: 10 }}>
        <span className="sk" style={{ width: 240, height: 30 }} />
        <span className="sk" style={{ width: 380, height: 16 }} />
      </div>
      <span className="sk" style={{ width: "100%", height: 150, borderRadius: 20 }} />
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
        <span className="sk" style={{ height: 260, borderRadius: 18 }} />
        <span className="sk" style={{ height: 260, borderRadius: 18 }} />
      </div>
    </div>
  );
}
