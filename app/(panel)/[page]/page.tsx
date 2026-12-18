import Link from "next/link";
import { notFound } from "next/navigation";
import { Ghost } from "@/components/Ghost";
import { NoShop, PageHead, ToolChip } from "@/components/ui";
import { getSession } from "@/lib/session";
import { STEP_PAGES, stepPage, type StepPage } from "@/lib/steps";

export function generateStaticParams() {
  return STEP_PAGES.map((p) => ({ page: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }) {
  const p = stepPage((await params).page);
  return { title: p ? `${p.title} · Ecom Prodige` : "Ecom Prodige" };
}

// Où on en est dans le parcours, avec l'étape d'avant et celle d'après.
function Progress({ page }: { page: StepPage }) {
  const i = STEP_PAGES.indexOf(page);
  const prev = STEP_PAGES[i - 1];
  const next = STEP_PAGES[i + 1];
  const last = Number(page.step.split("-").pop());
  return (
    <nav className="progress" aria-label="Position dans le parcours">
      {prev ? <Link href={`/${prev.slug}`}>{prev.title}</Link> : <span />}
      <span className="progress-track" aria-hidden="true"><i style={{ width: `${last * 10}%` }} /></span>
      {next ? <Link href={`/${next.slug}`} style={{ textAlign: "right" }}>{next.title}</Link> : <span />}
    </nav>
  );
}

// Le même contenu, présenté de quatre façons selon la page.
function Does({ page, as }: { page: StepPage; as: "bandeau" | "colonne" | "fil" }) {
  return (
    <div className={`does does-${as}`}>
      {as === "colonne" && <h2 className="h2">Ce que le robot fera ici</h2>}
      <ol>
        {page.does.map((d, i) => (
          <li key={d}><span className="does-n">{i + 1}</span><span>{d}</span></li>
        ))}
      </ol>
      {page.tools.length > 0 && (
        <div className="does-tools">
          <span className="sub">Outils utilisés</span>
          {page.tools.map((t) => <ToolChip key={t} tool={t} />)}
        </div>
      )}
    </div>
  );
}

function Preview({ page, note }: { page: StepPage; note: "barre" | "centre" }) {
  return (
    <section className={`ghost ghost-${note}`}>
      <div className="ghost-body" aria-hidden="true"><Ghost kind={page.ghost} /></div>
      <div className="ghost-note">
        <p><strong>Aperçu de la page.</strong> Cette étape s’active dès que son bloc est construit, rien n’est simulé ici.</p>
        <button type="button" className="btn" disabled>{page.action}</button>
      </div>
    </section>
  );
}

export default async function StepPageView({ params }: { params: Promise<{ page: string }> }) {
  const p = stepPage((await params).page);
  if (!p) notFound();
  const s = await getSession();
  const label = p.step.includes("-") ? `Étapes ${p.step.replace("-", " et ")} sur 10` : `Étape ${p.step} sur 10`;

  return (
    <div className="page">
      <PageHead title={p.title} sub={p.summary} right={<span className="chip">{label}</span>} />
      {!s.shop ? <NoShop /> : (
        <>
          <Progress page={p} />
          {p.layout === "bandeau" && (<><Does page={p} as="bandeau" /><Preview page={p} note="barre" /></>)}
          {p.layout === "fil" && (<><Preview page={p} note="barre" /><Does page={p} as="fil" /></>)}
          {p.layout === "colonne" && (<div className="cols"><Preview page={p} note="centre" /><Does page={p} as="colonne" /></div>)}
          {p.layout === "colonne-gauche" && (<div className="cols cols-rev"><Does page={p} as="colonne" /><Preview page={p} note="centre" /></div>)}
        </>
      )}
    </div>
  );
}
