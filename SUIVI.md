# Suivi du projet

Fichier à lire avant de toucher au code, et à mettre à jour à la fin de chaque bloc.

## Règles du projet

1. **Panel privé entre amis.** Pas d'inscription, pas de paiement, pas de rôles.
2. **Aucune fausse donnée.** Un compte neuf démarre vide. Une page pas encore codée le dit clairement.
3. **Une boutique à la fois.** Chaque page travaille sur la boutique sélectionnée dans le menu.
4. **Le robot ne fait rien sans un clic**, tant que la page Automatisations n'est pas codée.
5. **Aucune clé dans le code.** Elles vivent dans les réglages de Vercel.
6. **Textes en français**, tutoiement, phrases courtes.
8. **Ordinateur uniquement.** Pas de version mobile à prévoir.
10. **Pas deux pages identiques.** Chaque page du parcours a sa mise en page et sa silhouette (`ghost`, `layout` dans `lib/steps.ts`).
11. **Peu d’icônes.** Elles servent dans le menu et sur les boutons d’action, pas en décoration dans le contenu.
12. **Retour immédiat au clic.** Liens et boutons passent par `components/Pending.tsx`.
9. **Couleurs par variables CSS** (`app/globals.css`), jamais en dur : les deux thèmes doivent rester lisibles.
7. **Un bloc = une branche**, fusionnée dans `main` quand elle marche.

## Structure

| Dossier | Contenu |
|---|---|
| `app/connexion` | Page de connexion |
| `app/(panel)` | Toutes les pages du panel, derrière la connexion |
| `app/(panel)/[page]` | Les neuf pages du parcours, décrites dans `lib/steps.ts` |
| `app/actions.ts` | Actions serveur : connexion, boutiques, profil |
| `components` | Menu, avatar, icônes, formulaires |
| `lib/session.ts` | Compte, profil, boutiques et boutique sélectionnée |
| `proxy.ts` | Renvoie vers la connexion toute personne non connectée |
| `supabase/migrations` | Schéma de la base, déjà appliqué |

## Base de données

- `profiles` : nom affiché, mot-clé de l'avatar, boutique sélectionnée
- `shops` : les boutiques d'un compte, avec leur étape (1 à 10) et leur couleur
- `runs` : la mémoire du robot, une ligne par exécution d'une étape

Chaque compte ne voit que ses propres lignes (règles RLS).

## Fait

- [x] Socle : connexion, menu, boutiques (créer, changer), profil avec avatar, pages vides du parcours
- [x] Design du socle : accueil en trois gestes, frise des dix étapes, aperçus des pages à venir, couleur par boutique, thème clair ou sombre, recherche rapide (Ctrl + K), confirmations en bas d’écran, logo

## À faire, dans l'ordre

- [ ] Recherche produit : relier BrandSearch, afficher les vrais produits
- [ ] Le cerveau : clé OpenAI, skill Validation, note sur 10
- [ ] Sourcing, puis Marque et offre
- [ ] Boutique et Opérations : relier Shopify
- [ ] Créatives (Kie AI), Lancement et Résultats (Meta)
- [ ] Veille concurrentielle, Automatisations

## Écrans encore à concevoir

Fiche d'un produit, atelier d'une créative, détail d'une campagne, fenêtre pour relier un outil.

## Maquette

La maquette de référence est un artifact Claude (canevas « Panel d'automatisation e-commerce »).
Elle sert de modèle visuel : ses données sont des exemples, à ne pas recopier.
