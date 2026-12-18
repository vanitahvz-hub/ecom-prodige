import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Journey } from "@/components/Journey";
import { Onboarding } from "@/components/Onboarding";
import { PageHead, SectionTitle } from "@/components/ui";
import { shopHex } from "@/lib/colors";
import { getSession } from "@/lib/session";
import { STEP_PAGES } from "@/lib/steps";

type Run = { id: string; step: string; status: string; created_at: string };
const STATUS: Record<string, string> = { en_cours: "En cours", termine: "Terminé", echec: "Échec", a_valider: "À valider" };

export default async function Dashboard() {
  const s = await getSession();
  if (!s.shop) {
    return (
      <div className="page">
        <PageHead title="Tableau de bord" sub="L’état d’une boutique à la fois" />
        <Onboarding hasShop={false} />
      </div>
    );
  }
  const shop = s.shop;
  const { data: runs } = await s.supabase.from("runs").select("id, step, status, created_at").eq("shop_id", shop.id).order("created_at", { ascending: false }).limit(8).returns<Run[]>();
  const next = [...STEP_PAGES].reverse().find((p) => p.first <= shop.step) ?? STEP_PAGES[0];
  const fresh = shop.step === 1 && (runs?.length ?? 0) === 0;
  const date = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris" });

  return (
    <div className="page">
      <PageHead title="Tableau de bord" sub={`Boutique ${s.shopIndex} sur ${s.shops.length}`} right={<span className="chip">Étape {shop.step} sur 10</span>} />

      <section className="hero" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "20px 32px" }}>
        <div className="row" style={{ gap: 18, minWidth: 0 }}>
          <span className="shop-tile shop-tile-lg" style={{ background: shopHex(shop.color) }}>{shop.name.slice(0, 1).toUpperCase()}</span>
          <div style={{ minWidth: 0 }}>
            <p className="sub">Boutique sélectionnée</p>
            <h2 style={{ marginTop: 2, fontSize: 34, lineHeight: 1.1, fontWeight: 700, letterSpacing: "-0.02em" }}>{shop.name}</h2>
            <p style={{ marginTop: 8, fontSize: 15, color: "var(--text2)", maxWidth: 520 }}>Prochaine étape : {next.title.toLowerCase()}. {next.summary}</p>
          </div>
        </div>
        <Link href={`/${next.slug}`} className="btn">Ouvrir {next.title}<Icon name="right" size={16} /></Link>
      </section>

      <section className="card stack">
        <SectionTitle icon="chart" title="Le parcours" sub="Dix étapes, de l’idée aux résultats. Clique sur une étape pour l’ouvrir." />
        <Journey step={shop.step} />
      </section>

      {fresh && <Onboarding hasShop />}

      <section className="card stack">
        <SectionTitle icon="sliders" title="Activité du robot" sub="Ce qu’il a fait sur cette boutique" />
        {runs && runs.length > 0 ? (
          <ul className="list">
            {runs.map((r) => (
              <li key={r.id}>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ display: "block", fontWeight: 600 }}>{r.step}</span>
                  <span className="sub" style={{ fontSize: 13 }}>{date.format(new Date(r.created_at))}</span>
                </span>
                <span className="chip">{STATUS[r.status] ?? r.status}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="sub">Rien pour l’instant. Chaque analyse lancée par le robot apparaîtra ici.</p>
        )}
      </section>
    </div>
  );
}
