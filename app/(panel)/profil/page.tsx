import { shuffleAvatar, signOut } from "@/app/actions";
import { Avatar } from "@/components/Avatar";
import { ProfileForm } from "@/components/forms";
import { Icon } from "@/components/Icon";
import { ButtonLink, SubmitButton } from "@/components/Pending";
import { PageHead, SectionTitle } from "@/components/ui";
import { shopHex } from "@/lib/colors";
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
            <Avatar seed={s.avatarSeed} size={104} gap="var(--card)" />
            <form action={shuffleAvatar} style={{ position: "absolute", right: -10, bottom: -10 }}>
              <SubmitButton className="shuffle" label="Changer d’avatar au hasard"><Icon name="shuffle" size={16} /></SubmitButton>
            </form>
          </span>
          <div style={{ minWidth: 0 }}>
            <h2 style={{ fontSize: 30, lineHeight: 1.15, fontWeight: 700, letterSpacing: "-0.02em" }}>{s.name}</h2>
            <p style={{ marginTop: 6, fontSize: 15, color: "var(--text2)" }}>{s.email}</p>
            <p className="sub" style={{ marginTop: 4 }}>Le bouton bleu tire un nouvel avatar au hasard.</p>
          </div>
        </div>
        <form action={signOut}>
          <SubmitButton className="btn btn-ghost">Se déconnecter</SubmitButton>
        </form>
      </section>

      <div className="wrap" style={{ alignItems: "flex-start" }}>
        <section className="card stack" style={{ flex: "1 1 400px", minWidth: 0 }}>
          <SectionTitle title="Mes informations" sub="Ton nom dans le panel" />
          <ProfileForm name={s.name} email={s.email} />
        </section>

        <section className="card stack" style={{ flex: "1 1 360px", minWidth: 0 }}>
          <SectionTitle title="Mes boutiques" sub={s.shops.length === 0 ? "Aucune boutique pour l’instant" : `${s.shops.length} ${s.shops.length > 1 ? "boutiques" : "boutique"} sur ce compte`} />
          {s.shops.length > 0 && (
            <ul className="list">
              {s.shops.map((shop) => (
                <li key={shop.id}>
                  <span className="shop-tile" style={{ background: shopHex(shop.color) }}>{shop.name.slice(0, 1).toUpperCase()}</span>
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <span style={{ display: "block", fontSize: 15, fontWeight: 650 }}>{shop.name}</span>
                    <span className="sub" style={{ fontSize: 13 }}>Étape {shop.step} sur 10</span>
                  </span>
                  {shop.id === s.shop?.id && <span className="chip chip-blue">Sélectionnée</span>}
                </li>
              ))}
            </ul>
          )}
          <div><ButtonLink href="/boutiques/nouvelle" className="btn btn-ghost">Créer une boutique</ButtonLink></div>
        </section>
      </div>
    </div>
  );
}
