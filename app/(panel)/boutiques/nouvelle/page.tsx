import { ShopForm } from "@/components/forms";
import { PageHead, SectionTitle } from "@/components/ui";

export const metadata = { title: "Créer une boutique · Ecom Prodige" };

export default function Page() {
  return (
    <div className="page">
      <PageHead title="Créer une boutique" sub="Chaque boutique a son propre parcours, de la recherche produit aux résultats" />
      <section className="card stack">
        <SectionTitle icon="store" title="Nouvelle boutique" sub="Elle démarre vide, à l’étape 1" />
        <ShopForm />
      </section>
    </div>
  );
}
