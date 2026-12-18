import type { GhostKind } from "@/components/Ghost";
import type { IconName } from "@/components/Icon";

export type Tool = "brandsearch" | "shopify" | "kie" | "meta" | "tiktok" | "solveo";

export const TOOLS: Record<Tool, { name: string; role: string }> = {
  brandsearch: { name: "BrandSearch", role: "Recherche de produits" },
  shopify: { name: "Shopify", role: "Tes boutiques en ligne" },
  kie: { name: "Kie AI", role: "Images et vidéos" },
  meta: { name: "Meta", role: "Publicités Facebook et Instagram" },
  tiktok: { name: "TikTok", role: "Publicités TikTok" },
  solveo: { name: "Solveo", role: "Service client" },
};

export type StepPage = {
  slug: string;
  title: string;
  icon: IconName;
  step: string; // affiché dans le menu : "1-2", "3"…
  first: number; // première étape couverte, pour l'avancement
  group: string;
  summary: string; // ce que fera le robot ici
  does: string[];
  tools: Tool[];
  ghost: GhostKind; // silhouette de la page
  layout: "bandeau" | "colonne" | "colonne-gauche" | "fil"; // mise en page propre à la page
  action: string; // libellé du bouton principal
};

// Les pages du parcours, dans l'ordre. Chaque page fera tourner un skill DTC.
export const STEP_PAGES: StepPage[] = [
  {
    slug: "recherche-produit", title: "Recherche produit", icon: "search", step: "1-2", first: 1, group: "Produit",
    summary: "Les produits du moment, avec une courte analyse, à lancer en un clic.",
    does: ["Récupère les produits du moment depuis BrandSearch", "Résume pour chacun pourquoi il peut marcher", "Te laisse en envoyer un en validation"],
    tools: ["brandsearch"],
    ghost: "catalogue", layout: "bandeau", action: "Chercher des produits",
  },
  {
    slug: "validation", title: "Validation", icon: "check", step: "3", first: 3, group: "Produit",
    summary: "Une analyse complète du produit choisi, avec une note franche sur 10.",
    does: ["Passe le produit par sept vérifications", "Donne une note sur 10 et un verdict clair", "Liste les points forts, les défauts et les ajustements"],
    tools: [],
    ghost: "score", layout: "colonne", action: "Lancer l’analyse",
  },
  {
    slug: "sourcing", title: "Sourcing", icon: "box", step: "4", first: 4, group: "Produit",
    summary: "Les fournisseurs comparés sur une base commune, avec le coût rendu.",
    does: ["Compare plusieurs fournisseurs", "Calcule le coût livré par circuit", "Prépare les questions à leur envoyer"],
    tools: [],
    ghost: "table", layout: "fil", action: "Comparer les fournisseurs",
  },
  {
    slug: "marque-offre", title: "Marque et offre", icon: "tag", step: "5", first: 5, group: "Marque et boutique",
    summary: "Le positionnement, l’offre chiffrée et l’identité de la marque.",
    does: ["Positionne le produit face aux alternatives", "Chiffre chaque formule de l’offre", "Propose une identité de marque à valider"],
    tools: [],
    ghost: "brand", layout: "colonne-gauche", action: "Construire la marque",
  },
  {
    slug: "boutique", title: "Boutique", icon: "store", step: "6", first: 6, group: "Marque et boutique",
    summary: "La boutique Shopify construite depuis la direction de marque acceptée.",
    does: ["Crée le thème sans le publier", "Ajoute les produits, les pages et le panier", "Vérifie le parcours d’achat sur mobile"],
    tools: ["shopify"],
    ghost: "browser", layout: "bandeau", action: "Construire la boutique",
  },
  {
    slug: "creatives", title: "Créatives", icon: "image", step: "7", first: 7, group: "Créatives",
    summary: "Les images et vidéos publicitaires, écrites puis générées.",
    does: ["Écrit chaque créative avant de la produire", "Génère les images et les vidéos", "Juge compréhension, désir et conformité"],
    tools: ["kie"],
    ghost: "masonry", layout: "fil", action: "Créer les créatives",
  },
  {
    slug: "operations", title: "Opérations", icon: "truck", step: "8", first: 8, group: "Lancement",
    summary: "La vérification que la boutique est prête à recevoir des commandes.",
    does: ["Contrôle stock, livraison et e-mails", "Passe une commande d’essai", "Rend un verdict : prête ou pas prête"],
    tools: ["shopify"],
    ghost: "checklist", layout: "colonne", action: "Vérifier la boutique",
  },
  {
    slug: "lancement", title: "Lancement", icon: "megaphone", step: "9", first: 9, group: "Lancement",
    summary: "Le test publicitaire préparé : budget, durée, créatives, règles d’arrêt.",
    does: ["Fixe le contrat de test avec toi", "Vérifie la mesure des achats", "Tient le journal du test"],
    tools: ["meta", "tiktok"],
    ghost: "contract", layout: "colonne-gauche", action: "Préparer le test",
  },
  {
    slug: "resultats", title: "Résultats", icon: "chart", step: "10", first: 10, group: "Lancement",
    summary: "La lecture du test et une recommandation : continuer, modifier ou arrêter.",
    does: ["Rapproche commandes et dépenses", "Calcule la contribution réelle", "Recommande la suite, tu décides"],
    tools: ["meta"],
    ghost: "chart", layout: "bandeau", action: "Lire les résultats",
  },
];

export const stepPage = (slug: string) => STEP_PAGES.find((p) => p.slug === slug);
