import { NotBuilt, PageHead } from "@/components/ui";

export const metadata = { title: "Veille concurrentielle · Ecom Prodige" };

export default function Page() {
  return (
    <div className="page">
      <PageHead title="Veille concurrentielle" sub="Ce que font les marques que tu surveilles" />
      <NotBuilt what="La veille n’est pas encore codée. Tu pourras y désigner des marques à suivre, et le robot tiendra des relevés datés de leurs publicités, offres et prix." />
    </div>
  );
}
