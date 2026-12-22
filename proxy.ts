import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(req: NextRequest) {
  let res = NextResponse.next({ request: req });
  const db = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
      },
    },
  });
  const { data: { user } } = await db.auth.getUser();
  const path = req.nextUrl.pathname;
  const protectedPath = path === "/app" || path.startsWith("/app/");
  const authPage = path === "/login" || path === "/signup";
  if ((protectedPath && !user) || (authPage && user)) {
    const url = req.nextUrl.clone();
    url.pathname = user ? "/app" : "/login";
    url.search = "";
    const redirect = NextResponse.redirect(url);
    res.cookies.getAll().forEach((c) => redirect.cookies.set(c));
    return redirect;
  }
  return res;
}

export const config = { matcher: ["/((?!_next/static|_next/image|api/stripe|.*\\.(?:png|jpg|svg|ico|webp)$).*)"] };
