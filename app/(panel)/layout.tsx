import { Sidebar } from "@/components/Sidebar";
import { getSession } from "@/lib/session";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const s = await getSession();
  let toValidate = 0;
  if (s.shop) {
    const { count } = await s.supabase.from("runs").select("id", { count: "exact", head: true }).eq("shop_id", s.shop.id).eq("status", "a_valider");
    toValidate = count ?? 0;
  }
  return (
    <div className="shell">
      <Sidebar shops={s.shops.map(({ id, name }) => ({ id, name }))} currentId={s.shop?.id ?? null} name={s.name} avatarSeed={s.avatarSeed} toValidate={toValidate} />
      <main className="content">{children}</main>
    </div>
  );
}
