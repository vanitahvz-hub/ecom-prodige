import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { Ghost } from "@/components/Ghost";
import { Journey } from "@/components/Journey";
import { NoShop, PageHead, ToolChip } from "@/components/ui";
import { getSession } from "@/lib/session";
import { STEP_PAGES, stepPage } from "@/lib/steps";

const ACTION: Record<string, string> = {
  "recherche-produit": "Chercher des produits", validation: "Lancer l’analyse", sourcing: "Comparer les fournisseurs",
  "marque-offre": "Construire la marque", boutique: "Construire la boutique", creatives: "Créer les créatives",
  operations: "Vérifier la boutique", lancement: "Préparer le test", resultats: "Lire les résultats",
};

export function generateStaticParams() {
  return STEP_PAGES.map((p) => ({ page: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }) {
  const p = stepPage((await params).page);
  return { title: p ? `${p.title} · Ecom Prodige` : "Ecom Prodige" };
}

export default async function StepPage({ params }: { params: Promise<{ page: string }> }) {
  const p = stepPage((await params).page);
  if (!p) notFound();
  const s = await getSession();
  const label = p.step.includes("-") ? `Étapes ${p.step.replace("-", " et ")} sur 10` : `Étape ${p.step} sur 10`;

  return (
    <div className="page">
      <PageHead title={p.title} sub={p.summary} right={<span className="chip">{label}</span>} />
      {!s.shop ? (
        <NoShop />
      ) : (
        <>
          <Journey step={s.shop.step} here={p.slug} />
          <div className="split">
            <section className="card stack">
              <div className="row">
                <span className="ibox"><Icon name={p.icon} size={19} /></span>
                <div>
                  <p className="sub">Pour la boutique {s.shop.name}</p>
                  <h2 className="h2">Ce que le robot fera ici</h2>
                </div>
              </div>
              <ul className="list">
                {p.does.map((d, i) => (
                  <li key={d}><span className="num">{i + 1}</span><span style={{ fontSize: 15 }}>{d}</span></li>
                ))}
              </ul>
              {p.tools.length > 0 && (
                <div className="stack" style={{ gap: 8, marginTop: "auto" }}>
                  <span className="sub">Outils utilisés</span>
                  <div className="row" style={{ flexWrap: "wrap", gap: 8 }}>{p.tools.map((t) => <ToolChip key={t} tool={t} />)}</div>
                </div>
              )}
            </section>
            <Ghost slug={p.slug} action={ACTION[p.slug] ?? "Lancer"} />
          </div>
        </>
      )}
    </div>
  );
}
