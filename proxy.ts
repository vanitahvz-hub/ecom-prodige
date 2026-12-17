import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { isConfigured, SUPABASE_KEY, SUPABASE_URL } from "@/lib/env";

// Rafraîchit la session à chaque requête et renvoie vers la connexion
// toute personne non connectée.
export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (!isConfigured) {
    if (path === "/configuration") return NextResponse.next();
    return NextResponse.redirect(new URL("/configuration", request.url));
  }

  let response = NextResponse.next({ request });
  const supabase = createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        for (const { name, value } of list) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        for (const { name, value, options } of list) response.cookies.set(name, value, options);
      },
    },
  });
  const { data } = await supabase.auth.getUser();
  const connected = data.user !== null;

  if (!connected && path !== "/connexion") {
    const url = new URL("/connexion", request.url);
    const redirect = NextResponse.redirect(url);
    for (const c of response.cookies.getAll()) redirect.cookies.set(c);
    return redirect;
  }
  if (connected && (path === "/connexion" || path === "/configuration")) {
    const redirect = NextResponse.redirect(new URL("/", request.url));
    for (const c of response.cookies.getAll()) redirect.cookies.set(c);
    return redirect;
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|logos/|courbes.png).*)"],
};
