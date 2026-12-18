"use client";

import { useActionState } from "react";
import { createShop, saveProfile, signIn, type FormState } from "@/app/actions";
import { Spinner } from "@/components/Pending";

const start: FormState = {};

function Feedback({ state }: { state: FormState }) {
  if (state.error) return <p className="error" role="alert">{state.error}</p>;
  if (state.ok) return <p className="ok" role="status">{state.ok}</p>;
  return null;
}

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, start);
  return (
    <form action={action} className="stack" style={{ gap: 20 }}>
      <label className="field">
        <span>E-mail</span>
        <input name="email" type="email" autoComplete="username" placeholder="prenom.nom@exemple.fr" required />
      </label>
      <label className="field">
        <span>Mot de passe</span>
        <input name="password" type="password" autoComplete="current-password" placeholder="Ton mot de passe" required />
      </label>
      <Feedback state={state} />
      <button type="submit" className="btn" disabled={pending}>{pending && <Spinner />}{pending ? "Connexion…" : "Se connecter"}</button>
    </form>
  );
}

export function ShopForm() {
  const [state, action, pending] = useActionState(createShop, start);
  return (
    <form action={action} className="stack" style={{ maxWidth: 460 }}>
      <label className="field">
        <span>Nom de la boutique</span>
        <input name="name" maxLength={60} placeholder="Par exemple : Nuage" required autoFocus />
        <small>Tu pourras le changer plus tard. La boutique Shopify se relie à l’étape 6.</small>
      </label>
      <Feedback state={state} />
      <div><button type="submit" className="btn" disabled={pending}>{pending && <Spinner />}{pending ? "Création…" : "Créer la boutique"}</button></div>
    </form>
  );
}

export function ProfileForm({ name, email }: { name: string; email: string }) {
  const [state, action, pending] = useActionState(saveProfile, start);
  return (
    <form action={action} className="stack">
      <label className="field">
        <span>Nom affiché</span>
        <input name="display_name" maxLength={60} defaultValue={name} required />
      </label>
      <label className="field">
        <span>E-mail de connexion</span>
        <input value={email} readOnly style={{ background: "var(--soft)", color: "var(--mut)" }} />
        <small>L’e-mail se change depuis Supabase, pas depuis le panel.</small>
      </label>
      <Feedback state={state} />
      <div><button type="submit" className="btn" disabled={pending}>{pending && <Spinner />}{pending ? "Enregistrement…" : "Enregistrer"}</button></div>
    </form>
  );
}
