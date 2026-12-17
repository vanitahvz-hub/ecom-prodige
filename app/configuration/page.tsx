export const metadata = { title: "Configuration · Ecom Prodige" };

// Affichée tant que les deux valeurs Supabase ne sont pas réglées sur l'hébergement.
export default function Page() {
  return (
    <div className="login-main" style={{ minHeight: "100dvh" }}>
      <div className="login-card" style={{ maxWidth: 560 }}>
        <h2>Le panel n’est pas encore relié à sa base</h2>
        <p style={{ fontSize: 15 }}>Deux réglages manquent sur l’hébergement :</p>
        <ul style={{ margin: 0, paddingLeft: 20, fontSize: 15, lineHeight: 1.7 }}>
          <li><code>NEXT_PUBLIC_SUPABASE_URL</code></li>
          <li><code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code></li>
        </ul>
        <p className="sub" style={{ fontSize: 14.5 }}>
          Ajoute-les dans Vercel (Settings, Environment Variables), puis relance un déploiement. Les valeurs se trouvent dans Supabase, rubrique API.
        </p>
      </div>
    </div>
  );
}
