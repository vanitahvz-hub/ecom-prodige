import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type Shop = { id: string; name: string; color: string; shopify_domain: string | null; step: number; created_at: string };
export type Profile = { display_name: string; avatar_seed: string; current_shop_id: string | null };

// Tout ce dont une page du panel a besoin : le compte, son profil,
// ses boutiques et la boutique sélectionnée. Une seule lecture par requête.
export const getSession = cache(async () => {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect("/connexion");

  const [{ data: profile }, { data: shops }] = await Promise.all([
    supabase.from("profiles").select("display_name, avatar_seed, current_shop_id").eq("id", auth.user.id).maybeSingle<Profile>(),
    supabase.from("shops").select("id, name, color, shopify_domain, step, created_at").order("created_at").returns<Shop[]>(),
  ]);

  const list = shops ?? [];
  const current = list.find((s) => s.id === profile?.current_shop_id) ?? list[0] ?? null;
  const email = auth.user.email ?? "";
  return {
    supabase,
    userId: auth.user.id,
    email,
    name: profile?.display_name || email.split("@")[0] || "Mon compte",
    avatarSeed: profile?.avatar_seed || auth.user.id,
    shops: list,
    shop: current,
    shopIndex: current ? list.indexOf(current) + 1 : 0,
  };
});
