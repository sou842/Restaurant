import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Lets a link like https://example.com/?title=Olive%20Garden rebrand the whole site.
// The name is remembered in a cookie so it sticks while the visitor browses other pages.
// An empty value (?title=) clears it and goes back to the default name.
export function proxy(request: NextRequest) {
  const raw = request.nextUrl.searchParams.get("title");
  if (raw === null) return NextResponse.next();

  const title = raw.replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 40);
  const headers = new Headers(request.headers);
  if (title) headers.set("x-site-title", encodeURIComponent(title));
  else headers.delete("x-site-title");

  const response = NextResponse.next({ request: { headers } });
  if (title) response.cookies.set("site-title", encodeURIComponent(title), { path: "/", maxAge: 60 * 60 * 24 * 30, sameSite: "lax" });
  else response.cookies.delete("site-title");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\..*).*)"],
};
