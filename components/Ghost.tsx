import { Icon } from "@/components/Icon";

export type GhostKind = "cards" | "score" | "table" | "brand" | "media" | "chart";

const KIND: Record<string, GhostKind> = {
  "recherche-produit": "cards", validation: "score", sourcing: "table", "marque-offre": "brand", boutique: "brand",
  creatives: "media", operations: "table", lancement: "table", resultats: "chart",
};
export const ghostFor = (slug: string): GhostKind => KIND[slug] ?? "table";

const B = ({ w, h = 12, r = 6 }: { w: number | string; h?: number; r?: number }) => (
  <span className="g" style={{ width: w, height: h, borderRadius: r }} />
);

function Shape({ kind }: { kind: GhostKind }) {
  if (kind === "cards") {
    return (
      <div className="ghost-grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
        {[0, 1, 2].map((i) => (
          <div key={i} className="ghost-card">
            <span className="g" style={{ width: "100%", height: 120, borderRadius: 12 }} />
            <B w="70%" h={14} /><B w="92%" /><B w="60%" />
            <div style={{ display: "flex", gap: 8, marginTop: 4 }}><B w={84} h={32} r={9} /><B w={60} h={32} r={9} /></div>
          </div>
        ))}
      </div>
    );
  }
  if (kind === "score") {
    return (
      <div className="ghost-grid" style={{ gridTemplateColumns: "190px 1fr", alignItems: "center" }}>
        <span className="g-ring" />
        <div className="ghost-rows">
          {[88, 64, 92, 76, 58].map((w, i) => (
            <div key={i} className="ghost-row"><B w={34} h={34} r={10} /><B w="34%" /><span style={{ flex: 1 }} /><span className="g-bar"><i style={{ width: `${w}%` }} /></span></div>
          ))}
        </div>
      </div>
    );
  }
  if (kind === "brand") {
    return (
      <div className="ghost-grid" style={{ gridTemplateColumns: "1fr 170px", alignItems: "center" }}>
        <div className="ghost-rows" style={{ gap: 14 }}>
          <B w="62%" h={22} /><B w="94%" /><B w="80%" />
          <div style={{ display: "flex", gap: 10 }}>{[0, 1, 2, 3].map((i) => <span key={i} className="g" style={{ width: 54, height: 54, borderRadius: 14, opacity: 1 - i * 0.18 }} />)}</div>
          <div style={{ display: "flex", gap: 10 }}><B w="30%" h={60} r={12} /><B w="30%" h={60} r={12} /><B w="30%" h={60} r={12} /></div>
        </div>
        <span className="g" style={{ width: 170, height: 300, borderRadius: 26 }} />
      </div>
    );
  }
  if (kind === "media") {
    return (
      <div className="ghost-grid" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="ghost-card">
            <span className="g" style={{ width: "100%", height: 210, borderRadius: 14 }} />
            <B w="75%" h={14} /><B w="50%" />
          </div>
        ))}
      </div>
    );
  }
  if (kind === "chart") {
    return (
      <div className="ghost-rows" style={{ gap: 18 }}>
        <div style={{ display: "flex", gap: 14 }}>{[0, 1, 2, 3].map((i) => <div key={i} className="ghost-card" style={{ flex: 1 }}><B w="55%" /><B w="40%" h={24} /></div>)}</div>
        <div className="g-chart">{[38, 52, 46, 70, 62, 84, 78, 96, 88, 72, 90, 100].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
      </div>
    );
  }
  return (
    <div className="ghost-rows">
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} className="ghost-row"><B w={38} h={38} r={11} /><div className="ghost-rows" style={{ gap: 7, flex: 1 }}><B w={`${44 - i * 4}%`} h={14} /><B w={`${70 - i * 6}%`} /></div><B w={72} h={26} r={8} /><B w={84} h={32} r={9} /></div>
      ))}
    </div>
  );
}

// Silhouette de ce que la page affichera une fois son bloc construit. Aucune donnée inventée.
export function Ghost({ slug, action }: { slug: string; action: string }) {
  return (
    <section className="ghost card">
      <div className="ghost-body" aria-hidden="true"><Shape kind={ghostFor(slug)} /></div>
      <div className="ghost-veil">
        <span className="chip chip-blue"><Icon name="bolt" size={14} />Aperçu de la page</span>
        <p>Cette étape s’active dès que son bloc est construit. Rien n’est simulé ici.</p>
        <button type="button" className="btn" disabled>{action}</button>
      </div>
    </section>
  );
}
