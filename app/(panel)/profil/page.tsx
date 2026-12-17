import Link from "next/link";
import { shuffleAvatar, signOut } from "@/app/actions";
import { Avatar } from "@/components/Avatar";
import { ProfileForm } from "@/components/forms";
import { Icon } from "@/components/Icon";
import { PageHead, SectionTitle } from "@/components/ui";
import { getSession } from "@/lib/session";

export const metadata = { title: "Mon profil · Ecom Prodige" };

export default async function Page() {
  const s = await getSession();
  return (
    <div className="page">
      <PageHead title="Mon profil" sub="Ton avatar, ton nom et tes boutiques" />

      <section className="hero" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "20px 32px" }}>
        <div className="row" style={{ gap: 26, minWidth: 0 }}>
          <span style={{ position: "relative", flex: "none" }}>
            <Avatar seed={s.avatarSeed} size={104} gap="#ffffff" />
            <form action={shuffleAvatar} style={{ position: "absolute", right: -10, bottom: -10 }}>
              <button type="submit" aria-label="Changer d’avatar au hasard" style={{ width: 44, height: 44, padding: 0, border: 0, background: "none", cursor: "pointer", display: "grid", placeItems: "center" }}>
                <span style={{ width: 36, height: 36, borderRadius: "50%", background: "#2f5bea", color: "#fff", border: "3px solid #fff", display: "grid", placeItems: "center" }}>
                  <Icon name="shuffle" size={16} />
                </span>
              </button>
            </form>
          </span>
          <div style={{ minWidth: 0 }}>
            <h2 style={{ fontSize: 30, lineHeight: 1.15, fontWeight: 700, letterSpacing: "-0.02em" }}>{s.name}</h2>
            <p style={{ marginTop: 6, fontSize: 15, color: "#3b4150" }}>{s.email}</p>
            <p className="sub" style={{ marginTop: 4 }}>Le bouton bleu tire un nouvel avatar au hasard.</p>
          </div>
        </div>
        <form action={signOut}>
          <button type="submit" className="btn btn-ghost"><Icon name="out" size={16} />Se déconnecter</button>
        </form>
      </section>

      <div className="wrap" style={{ alignItems: "flex-start" }}>
        <section className="card stack" style={{ flex: "1 1 400px", minWidth: 0 }}>
          <SectionTitle icon="user" title="Mes informations" sub="Ton nom dans le panel" />
          <ProfileForm name={s.name} email={s.email} />
        </section>

        <section className="card stack" style={{ flex: "1 1 360px", minWidth: 0 }}>
          <SectionTitle icon="store" title="Mes boutiques" sub={s.shops.length === 0 ? "Aucune boutique pour l’instant" : `${s.shops.length} ${s.shops.length > 1 ? "boutiques" : "boutique"} sur ce compte`} />
          {s.shops.length > 0 && (
            <ul className="list">
              {s.shops.map((shop) => (
                <li key={shop.id}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logos/shopify.png" alt="" width={32} height={32} style={{ objectFit: "contain" }} />
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <span style={{ display: "block", fontSize: 15, fontWeight: 650 }}>{shop.name}</span>
                    <span className="sub" style={{ fontSize: 13 }}>Étape {shop.step} sur 10</span>
                  </span>
                  {shop.id === s.shop?.id && <span className="chip chip-blue">Sélectionnée</span>}
                </li>
              ))}
            </ul>
          )}
          <div><Link href="/boutiques/nouvelle" className="btn btn-ghost"><Icon name="plus" size={16} />Créer une boutique</Link></div>
        </section>
      </div>
    </div>
  );
}
