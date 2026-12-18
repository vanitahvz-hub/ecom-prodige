// Silhouettes des écrans à venir : une forme propre à chaque page, aucune donnée inventée.
export type GhostKind = "catalogue" | "score" | "table" | "brand" | "browser" | "masonry" | "checklist" | "contract" | "chart";

const B = ({ w, h = 12, r = 6, o }: { w: number | string; h?: number; r?: number; o?: number }) => (
  <span className="g" style={{ width: w, height: h, borderRadius: r, opacity: o }} />
);

export function Ghost({ kind }: { kind: GhostKind }) {
  if (kind === "catalogue") {
    return (
      <div className="ghost-rows" style={{ gap: 18 }}>
        <div style={{ display: "flex", gap: 8 }}>{[92, 70, 110, 64, 84].map((w, i) => <B key={i} w={w} h={32} r={16} o={i === 0 ? 1 : 0.6} />)}</div>
        <div className="ghost-grid" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="ghost-rows" style={{ gap: 10 }}>
              <span className="g" style={{ width: "100%", aspectRatio: "1 / 1", height: "auto", borderRadius: 14 }} />
              <B w="74%" h={14} /><B w="94%" /><B w="52%" />
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (kind === "score") {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
        <span className="g-ring" />
        <div className="ghost-rows" style={{ flex: 1, gap: 0 }}>
          {[88, 64, 92, 76, 58, 81, 49].map((w, i) => (
            <div key={i} className="ghost-row"><B w={`${26 + (i % 3) * 7}%`} /><span style={{ flex: 1 }} /><span className="g-bar"><i style={{ width: `${w}%` }} /></span><B w={26} /></div>
          ))}
        </div>
      </div>
    );
  }
  if (kind === "brand") {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
        <div className="ghost-rows" style={{ flex: 1, gap: 16 }}>
          <B w="38%" /><B w="88%" h={30} r={8} /><B w="66%" h={30} r={8} />
          <div style={{ display: "flex", gap: 0, marginTop: 8 }}>{[1, 0.8, 0.6, 0.42, 0.26].map((o, i) => <span key={i} className="g" style={{ flex: 1, height: 64, borderRadius: i === 0 ? "12px 0 0 12px" : i === 4 ? "0 12px 12px 0" : 0, opacity: o }} />)}</div>
          <B w="92%" /><B w="80%" /><B w="56%" />
        </div>
        <span className="g-phone"><i /><i /><i /></span>
      </div>
    );
  }
  if (kind === "browser") {
    return (
      <div className="g-browser">
        <div className="g-browser-bar"><i /><i /><i /><span className="g" style={{ flex: 1, height: 22, borderRadius: 11, marginLeft: 12 }} /></div>
        <div style={{ padding: 22, display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 26, alignItems: "center" }}>
          <span className="g" style={{ width: "100%", height: 230, borderRadius: 14 }} />
          <div className="ghost-rows" style={{ gap: 12 }}><B w="80%" h={24} r={8} /><B w="34%" h={18} /><B w="96%" /><B w="88%" /><B w="62%" /><B w="100%" h={44} r={11} /></div>
        </div>
      </div>
    );
  }
  if (kind === "masonry") {
    return (
      <div style={{ display: "flex", alignItems: "flex-end", gap: 14 }}>
        {[250, 190, 290, 220, 260].map((h, i) => (
          <div key={i} className="ghost-rows" style={{ flex: 1, gap: 9 }}>
            <span className="g" style={{ width: "100%", height: h, borderRadius: 16 }} />
            <B w={`${60 + (i % 2) * 20}%`} />
          </div>
        ))}
      </div>
    );
  }
  if (kind === "checklist") {
    return (
      <div className="ghost-rows" style={{ gap: 18 }}>
        <span className="g" style={{ width: "100%", height: 78, borderRadius: 16 }} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 32 }}>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <div key={i} className="ghost-row"><span className="g" style={{ width: 22, height: 22, borderRadius: 7 }} /><B w={`${48 + (i % 4) * 9}%`} /></div>
          ))}
        </div>
      </div>
    );
  }
  if (kind === "contract") {
    return (
      <div style={{ display: "flex", gap: 28, alignItems: "stretch" }}>
        <div className="g-ticket">
          {[0, 1, 2, 3].map((i) => <div key={i} className="ghost-rows" style={{ gap: 8 }}><B w="46%" /><B w="70%" h={22} r={7} /></div>)}
        </div>
        <div className="ghost-rows" style={{ flex: 1, gap: 14 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 8 }}>{Array.from({ length: 14 }, (_, i) => <span key={i} className="g" style={{ height: 52, borderRadius: 10, opacity: i < 5 ? 1 : 0.5 }} />)}</div>
          <B w="42%" /><B w="88%" /><B w="64%" />
        </div>
      </div>
    );
  }
  if (kind === "chart") {
    return (
      <div className="ghost-rows" style={{ gap: 22 }}>
        <div style={{ display: "flex", gap: 40 }}>{[0, 1, 2, 3].map((i) => <div key={i} className="ghost-rows" style={{ gap: 9 }}><B w={90} /><B w={130 - i * 14} h={30} r={8} /></div>)}</div>
        <div className="g-chart">{[38, 52, 46, 70, 62, 84, 78, 96, 88, 72, 90, 100, 82, 94].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
      </div>
    );
  }
  return (
    <div className="ghost-rows" style={{ gap: 0 }}>
      <div className="ghost-row" style={{ opacity: 0.6 }}><B w="22%" h={10} /><span style={{ flex: 1 }} /><B w={70} h={10} /><B w={70} h={10} /><B w={70} h={10} /></div>
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} className="ghost-row"><div className="ghost-rows" style={{ gap: 7, flex: 1 }}><B w={`${40 - i * 3}%`} h={14} /><B w={`${58 - i * 5}%`} /></div><B w={70} /><B w={70} /><B w={70} h={28} r={8} /></div>
      ))}
    </div>
  );
}
