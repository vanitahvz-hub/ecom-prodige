import { NoShop, PageHead } from "@/components/ui";
import { getSession } from "@/lib/session";

export const metadata = { title: "À valider · Ecom Prodige" };
type Run = { id: string; step: string; created_at: string };

export default async function Page() {
  const s = await getSession();
  const { data: runs } = s.shop
    ? await s.supabase.from("runs").select("id, step, created_at").eq("shop_id", s.shop.id).eq("status", "a_valider").order("created_at", { ascending: false }).returns<Run[]>()
    : { data: [] as Run[] };
  const date = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris" });

  return (
    <div className="page">
      <PageHead title="À valider" sub="Ce que le robot a préparé et qui attend ton accord" />
      {!s.shop ? <NoShop /> : runs && runs.length > 0 ? (
        <section className="card">
          <ul className="list">
            {runs.map((r) => (
              <li key={r.id}>
                <span style={{ flex: 1 }}>
                  <span style={{ display: "block", fontSize: 15, fontWeight: 650 }}>{r.step}</span>
                  <span className="sub" style={{ fontSize: 13 }}>{date.format(new Date(r.created_at))}</span>
                </span>
                <span className="chip chip-blue">À valider</span>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <section className="card stack" style={{ gap: 6 }}>
          <h2 className="h2">Rien à valider</h2>
          <p className="sub">Quand le robot prépare quelque chose qui demande ton accord pour {s.shop.name}, tu le retrouves ici.</p>
        </section>
      )}
    </div>
  );
}
