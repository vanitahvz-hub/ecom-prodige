import { NotBuilt, PageHead } from "@/components/ui";

export const metadata = { title: "Automatisations · Ecom Prodige" };

export default function Page() {
  return (
    <div className="page">
      <PageHead title="Automatisations" sub="Ce que le robot peut faire seul, et ce qu’il te demande" />
      <NotBuilt what="Les réglages d’autonomie ne sont pas encore codés. Pour l’instant, rien ne se lance sans toi : chaque action du robot partira d’un bouton que tu cliques." />
    </div>
  );
}
