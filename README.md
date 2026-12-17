# Ecom Prodige

Panel privé pour automatiser un e-commerce de A à Z, boutique par boutique.
Ce n'est pas un produit public : pas d'inscription, les accès sont créés à la main.

## Où on en est

Voir [SUIVI.md](SUIVI.md) : ce qui est fait, ce qui reste, et les règles du projet.

## Technique

- **Next.js 16** (App Router, TypeScript), hébergé sur Vercel
- **Supabase** : comptes de connexion et base de données (la mémoire du robot)
- **OpenAI** (à venir) : exécute les skills DTC, une étape à la fois

## Lancer en local

```bash
npm install
cp .env.example .env.local   # puis remplir les deux valeurs Supabase
npm run dev
```

## Réglages de l'hébergement

| Variable | Où la trouver |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase, Settings, API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase, Settings, API (clé publique) |

Aucune clé ne doit être écrite dans le code ni envoyée dans une conversation.

## Créer un accès

Dans Supabase : Authentication, Users, Add user (e-mail + mot de passe, « Auto confirm »).
Le profil se crée tout seul à la première connexion du compte.
