import { cookies, headers } from "next/headers";
import { site } from "@/site";

// The restaurant name for the current visitor: ?title=... (via proxy.ts), else the cookie, else site.name.
export async function getSiteName(): Promise<string> {
  const fromHeader = (await headers()).get("x-site-title");
  const fromCookie = (await cookies()).get("site-title")?.value;
  const value = fromHeader ?? fromCookie;
  if (!value) return site.name;
  try { return decodeURIComponent(value) || site.name; } catch { return site.name; }
}
