import Link from "next/link";
import { Icon, type IconName } from "@/components/Icon";

// Les trois premiers gestes d'un compte neuf.
export function Onboarding({ hasShop }: { hasShop: boolean }) {
  const steps: { icon: IconName; title: string; text: string; href: string; cta: string; state: "done" | "now" | "locked" }[] = [
    { icon: "store", title: "Crée ta boutique", text: "Donne-lui un nom. Elle démarre vide, à l’étape 1.", href: "/boutiques/nouvelle", cta: "Créer une boutique", state: hasShop ? "done" : "now" },
    { icon: "plug", title: "Regarde les outils du panel", text: "BrandSearch, Shopify, Kie AI, Meta : ils se relient bloc par bloc.", href: "/integrations", cta: "Voir les outils", state: hasShop ? "now" : "locked" },
    { icon: "search", title: "Lance ta première recherche", text: "Le robot te propose des produits, tu en choisis un à valider.", href: "/recherche-produit", cta: "Ouvrir la recherche", state: hasShop ? "now" : "locked" },
  ];
  const done = steps.filter((s) => s.state === "done").length;
  return (
    <section className="hero stack" style={{ gap: 22 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 16 }}>
        <div>
          <h2 style={{ fontSize: 30, lineHeight: 1.15, fontWeight: 700, letterSpacing: "-0.02em" }}>{hasShop ? "Ta boutique est prête à démarrer" : "Bienvenue dans le panel"}</h2>
          <p className="sub" style={{ marginTop: 6, fontSize: 15, maxWidth: 560 }}>Trois gestes pour commencer. Ensuite le parcours avance étape par étape, boutique par boutique.</p>
        </div>
        <div className="onb-progress" aria-label={`${done} geste sur 3 terminé`}>
          <span className="onb-bar"><i style={{ width: `${(done / 3) * 100}%` }} /></span>
          <span>{done} sur 3</span>
        </div>
      </div>
      <ol className="onb">
        {steps.map((s, i) => (
          <li key={s.title} className="onb-step" data-state={s.state}>
            <div className="row" style={{ gap: 12 }}>
              <span className="onb-num">{s.state === "done" ? <Icon name="tick" size={15} /> : i + 1}</span>
              <span className="ibox"><Icon name={s.icon} size={19} /></span>
            </div>
            <div>
              <h3 style={{ fontSize: 17, fontWeight: 700, letterSpacing: "-0.01em" }}>{s.title}</h3>
              <p className="sub" style={{ marginTop: 4 }}>{s.text}</p>
            </div>
            {s.state === "done" ? <span className="chip chip-green" style={{ alignSelf: "flex-start" }}>Fait</span>
              : s.state === "locked" ? <span className="chip" style={{ alignSelf: "flex-start" }}>Après la boutique</span>
              : <Link href={s.href} className={i === 0 ? "btn" : "btn btn-ghost"} style={{ alignSelf: "flex-start" }}>{s.cta}<Icon name="right" size={16} /></Link>}
          </li>
        ))}
      </ol>
    </section>
  );
}
