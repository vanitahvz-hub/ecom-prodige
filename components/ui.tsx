import { ButtonLink } from "@/components/Pending";
import { TOOLS, type Tool } from "@/lib/steps";

export function PageHead({ title, sub, right }: { title: string; sub: string; right?: React.ReactNode }) {
  return (
    <header className="page-head">
      <div>
        <h1>{title}</h1>
        <p>{sub}</p>
      </div>
      {right}
    </header>
  );
}

export function ToolChip({ tool }: { tool: Tool }) {
  return (
    <span className="tool">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/logos/${tool}.png`} alt="" />
      {TOOLS[tool].name}
    </span>
  );
}

export function SectionTitle({ title, sub }: { title: string; sub?: string }) {
  return (
    <div>
      <h2 className="h2">{title}</h2>
      {sub && <p className="sub">{sub}</p>}
    </div>
  );
}

// Affiché sur toute page qui a besoin d'une boutique quand le compte n'en a aucune.
export function NoShop() {
  return (
    <section className="card stack" style={{ alignItems: "flex-start", padding: 32 }}>
      <div>
        <h2 style={{ fontSize: 28, lineHeight: 1.15, fontWeight: 700, letterSpacing: "-0.02em" }}>Il faut d’abord une boutique</h2>
        <p className="sub" style={{ marginTop: 6, maxWidth: 560, fontSize: 15 }}>
          Tout le panel travaille boutique par boutique. Crée la tienne, puis reviens sur cette page.
        </p>
      </div>
      <ButtonLink href="/boutiques/nouvelle" className="btn">Créer une boutique</ButtonLink>
    </section>
  );
}

// État honnête d'un bloc qui n'est pas encore codé.
export function NotBuilt({ what }: { what: string }) {
  return (
    <section className="card stack" style={{ gap: 8 }}>
      <span className="chip" style={{ alignSelf: "flex-start" }}>Pas encore branché</span>
      <p style={{ fontSize: 15, maxWidth: 640 }}>{what}</p>
    </section>
  );
}
