import { NavProgress } from "@/components/Pending";
import { Sidebar } from "@/components/Sidebar";
import { Toaster } from "@/components/Toaster";
import { Topbar } from "@/components/Topbar";
import { shopHex } from "@/lib/colors";
import { readFlash, readTheme } from "@/lib/flash";
import { getSession } from "@/lib/session";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const [s, flash, theme] = await Promise.all([getSession(), readFlash(), readTheme()]);
  let toValidate = 0;
  if (s.shop) {
    const { count } = await s.supabase.from("runs").select("id", { count: "exact", head: true }).eq("shop_id", s.shop.id).eq("status", "a_valider");
    toValidate = count ?? 0;
  }
  const shops = s.shops.map(({ id, name, color }) => ({ id, name, hex: shopHex(color) }));
  return (
    <div className="shell">
      <NavProgress />
      <Sidebar shops={shops} currentId={s.shop?.id ?? null} name={s.name} avatarSeed={s.avatarSeed} toValidate={toValidate} />
      <main className="content">
        <Topbar shops={shops} currentId={s.shop?.id ?? null} theme={theme} />
        {children}
      </main>
      <Toaster flash={flash} />
    </div>
  );
}
