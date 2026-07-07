import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";

export async function middleware(request) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();

  const url = request.nextUrl;
  const needsAuth =
    url.pathname.startsWith("/app") ||
    url.pathname.startsWith("/admin") ||
    url.pathname.startsWith("/setup-password");

  if (!needsAuth) return response;

  if (!user) {
    const redirectUrl = url.clone();
    redirectUrl.pathname = "/login";
    redirectUrl.search = "";
    return NextResponse.redirect(redirectUrl);
  }

  // Enforce the allowlist on every protected request, so removing someone
  // in /admin locks them out immediately — even if they know their password.
  const adminEmail = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const email = (user.email || "").toLowerCase();
  if (email !== adminEmail) {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/allowed_emails?email=eq.${encodeURIComponent(email)}&select=email`,
        {
          headers: {
            apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
            Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
          },
        }
      );
      const rows = await res.json();
      if (!Array.isArray(rows) || rows.length === 0) {
        await supabase.auth.signOut();
        const redirectUrl = url.clone();
        redirectUrl.pathname = "/login";
        redirectUrl.search = "?error=" + encodeURIComponent("Your access has been removed.");
        return NextResponse.redirect(redirectUrl);
      }
    } catch {
      // If the check itself fails (network blip), let the request through rather than lock everyone out.
    }
  }

  return response;
}

export const config = {
  matcher: ["/app/:path*", "/admin/:path*", "/setup-password"],
};
