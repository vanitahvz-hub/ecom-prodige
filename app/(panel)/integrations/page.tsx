import Link from "next/link";
import { PageHead } from "@/components/ui";
import { STEP_PAGES, TOOLS, type Tool } from "@/lib/steps";

export const metadata = { title: "Intégrations · Ecom Prodige" };

const ABOUT: Record<Tool, string> = {
  brandsearch: "La source des produits du moment. Sans elle, la recherche produit reste vide.",
  shopify: "Chaque boutique du compte se relie ici. Le panel y crée le thème, les produits et les pages.",
  kie: "Le moteur qui génère les images et les vidéos des créatives.",
  meta: "Le compte publicitaire où partent les campagnes de test, et d’où reviennent les résultats.",
  tiktok: "À relier seulement si tu veux aussi diffuser sur TikTok.",
  solveo: "Les messages de tes clients sont traités dans Solveo.",
};

export default function Page() {
  const tools = Object.keys(TOOLS) as Tool[];
  return (
    <div className="page">
      <PageHead title="Intégrations" sub="Les outils que le panel utilise, et les pages qu’ils alimentent" right={<span className="chip">0 reliée sur {tools.length}</span>} />
      <div className="grid3">
        {tools.map((t) => {
          const pages = STEP_PAGES.filter((p) => p.tools.includes(t));
          return (
            <section key={t} className="card stack">
              <div className="row" style={{ alignItems: "flex-start" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="logo" src={`/logos/${t}.png`} alt="" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h2 className="h2">{TOOLS[t].name}</h2>
                  <p className="sub">{TOOLS[t].role}</p>
                </div>
                <span className="chip">Pas encore relié</span>
              </div>
              <p style={{ fontSize: 14.5, color: "var(--text2)" }}>{ABOUT[t]}</p>
              <div className="row" style={{ flexWrap: "wrap", gap: 6, marginTop: "auto" }}>
                {t === "solveo" ? (
                  <Link className="chip chip-blue" href="/service-client" style={{ textDecoration: "none" }}>Service client</Link>
                ) : pages.map((p) => (
                  <Link key={p.slug} className="chip chip-blue" href={`/${p.slug}`} style={{ textDecoration: "none" }}>{p.title}</Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
      <p className="sub">Les connexions s’ajoutent bloc par bloc. Aucune clé ne se saisit ici pour l’instant.</p>
    </div>
  );
}
