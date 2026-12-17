import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { NoShop, NotBuilt, PageHead, ToolChip } from "@/components/ui";
import { getSession } from "@/lib/session";
import { STEP_PAGES, stepPage } from "@/lib/steps";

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
          <section className="hero stack">
            <div className="row">
              <span className="ibox"><Icon name={p.icon} size={19} /></span>
              <div>
                <p className="sub">Pour la boutique {s.shop.name}</p>
                <h2 className="h2" style={{ fontSize: 22 }}>Ce que le robot fera ici</h2>
              </div>
            </div>
            <ul className="list" style={{ maxWidth: 620 }}>
              {p.does.map((d, i) => (
                <li key={d}><span className="num">{i + 1}</span><span style={{ fontSize: 15 }}>{d}</span></li>
              ))}
            </ul>
            {p.tools.length > 0 && (
              <div className="row" style={{ flexWrap: "wrap", gap: 8 }}>
                <span className="sub">Outils utilisés</span>
                {p.tools.map((t) => <ToolChip key={t} tool={t} />)}
              </div>
            )}
          </section>
          <NotBuilt what="Cette étape n’est pas encore codée. Elle s’activera ici, avec de vraies données, dès que son bloc sera construit." />
        </>
      )}
    </div>
  );
}
