import { cookies } from "next/headers";

// Message de confirmation affiché une fois, en bas de l'écran, après une action.
export async function flash(message: string) {
  const store = await cookies();
  store.set("flash", `${Date.now()}|${message}`, { path: "/", maxAge: 30, sameSite: "lax" });
}

export async function readFlash(): Promise<{ id: string; message: string } | null> {
  const raw = (await cookies()).get("flash")?.value;
  if (!raw) return null;
  const cut = raw.indexOf("|");
  return cut > 0 ? { id: raw.slice(0, cut), message: raw.slice(cut + 1) } : null;
}

export async function readTheme(): Promise<"light" | "dark"> {
  return (await cookies()).get("theme")?.value === "dark" ? "dark" : "light";
}
