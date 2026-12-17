import { Icon } from "@/components/Icon";

export const metadata = { title: "Service client · Ecom Prodige" };

export default function Page() {
  return (
    <div className="page" style={{ minHeight: "100%", justifyContent: "center", alignItems: "center" }}>
      <section className="hero stack" style={{ alignItems: "center", textAlign: "center", padding: "48px 56px", gap: 24 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logos/solveo.png" alt="Solveo" width={84} height={84} style={{ borderRadius: 20 }} />
        <h1 style={{ fontSize: 30, lineHeight: 1.15, fontWeight: 700, letterSpacing: "-0.02em" }}>On t’emmène sur Solveo</h1>
        <a className="btn" href="https://usesolveo.io" target="_blank" rel="noreferrer">Ouvrir Solveo maintenant<Icon name="external" size={16} /></a>
      </section>
    </div>
  );
}
