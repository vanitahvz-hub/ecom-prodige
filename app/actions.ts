"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type FormState = { error?: string; ok?: string };

export async function signIn(_prev: FormState, form: FormData): Promise<FormState> {
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  if (!email || !password) return { error: "Entre ton e-mail et ton mot de passe." };
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    return { error: error.status === 400 ? "E-mail ou mot de passe incorrect." : "Connexion impossible pour le moment. Réessaie dans un instant." };
  }
  redirect("/");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/connexion");
}

export async function createShop(_prev: FormState, form: FormData): Promise<FormState> {
  const name = String(form.get("name") ?? "").trim();
  if (name.length < 1 || name.length > 60) return { error: "Donne un nom à ta boutique, 60 caractères au plus." };
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect("/connexion");
  const { data, error } = await supabase.from("shops").insert({ name }).select("id").single();
  if (error || !data) return { error: "La boutique n’a pas pu être créée. Réessaie." };
  await supabase.from("profiles").update({ current_shop_id: data.id }).eq("id", auth.user.id);
  revalidatePath("/", "layout");
  redirect("/");
}

export async function selectShop(form: FormData) {
  const id = String(form.get("id") ?? "");
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect("/connexion");
  await supabase.from("profiles").update({ current_shop_id: id }).eq("id", auth.user.id);
  revalidatePath("/", "layout");
}

export async function saveProfile(_prev: FormState, form: FormData): Promise<FormState> {
  const name = String(form.get("display_name") ?? "").trim();
  if (name.length < 1 || name.length > 60) return { error: "Entre un nom, 60 caractères au plus." };
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect("/connexion");
  const { error } = await supabase.from("profiles").update({ display_name: name }).eq("id", auth.user.id);
  if (error) return { error: "Le nom n’a pas pu être enregistré. Réessaie." };
  revalidatePath("/", "layout");
  return { ok: "Nom enregistré." };
}

export async function shuffleAvatar() {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect("/connexion");
  await supabase.from("profiles").update({ avatar_seed: randomUUID() }).eq("id", auth.user.id);
  revalidatePath("/", "layout");
}
