import { LoginForm } from "@/components/forms";
import { Icon, type IconName } from "@/components/Icon";

export const metadata = { title: "Connexion · Ecom Prodige" };

const POINTS: [IconName, string, string][] = [
  ["search", "Trouver et valider un produit", "Recherche, analyse et note sur 10"],
  ["store", "Construire la boutique", "Marque, offre et boutique Shopify"],
  ["megaphone", "Créer et lancer les publicités", "Créatives, campagnes et résultats"],
];

export default function Page() {
  return (
    <div className="login">
      <div className="login-side">
        <div className="glow" aria-hidden="true"><span /><span /><span /></div>
        <div className="brand" style={{ width: 272, height: 68 }}>Ecom Prodige</div>
        <div className="stack" style={{ position: "relative", gap: 32 }}>
          <h1>Ton e-commerce, automatisé du produit aux résultats.</h1>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 16 }}>
            {POINTS.map(([icon, title, sub]) => (
              <li key={title} className="row">
                <span className="ibox" style={{ borderColor: "#2f3548", background: "#161a27", color: "#8fa6ff" }}><Icon name={icon} size={19} /></span>
                <span>
                  <span style={{ display: "block", fontSize: 15.5, fontWeight: 600 }}>{title}</span>
                  <span style={{ display: "block", fontSize: 13.5, color: "#a5abba" }}>{sub}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p style={{ position: "relative", fontSize: 13, color: "#c3c8d4" }}>Panel privé, réservé à l’équipe.</p>
      </div>
      <main className="login-main">
        <div className="login-card">
          <div>
            <h2>Connexion</h2>
            <p className="sub" style={{ marginTop: 6, fontSize: 14.5 }}>Entre les identifiants de ton accès.</p>
          </div>
          <LoginForm />
          <p className="sub" style={{ paddingTop: 18, borderTop: "1px solid var(--line)", fontSize: 13.5 }}>
            Pas encore d’accès ? Il n’y a pas d’inscription : les accès sont créés à la main.
          </p>
        </div>
      </main>
    </div>
  );
}
