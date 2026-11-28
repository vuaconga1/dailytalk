import { NextResponse } from "next/server";
import { prisma } from "@/server/db";
import { createHubSsoSession } from "@/server/auth";
import {
  hubApiKeyOrNull,
  verifyEmbedSsoToken,
} from "@/lib/embed-sso-token";

export const runtime = "nodejs";

const NO_STORE = { "Cache-Control": "private, no-store" };
const PRODUCT = "dailytalk";
const ADMIN_LANDING = "/admin";

async function resolveAdminUser(parsed: {
  email: string | null;
  username: string;
}) {
  const fallbackEmail =
    process.env.HUB_SSO_ADMIN_EMAIL?.trim()?.toLowerCase() || null;
  const emails = [parsed.email, fallbackEmail].filter(
    (v): v is string => Boolean(v),
  );

  for (const email of emails) {
    const user = await prisma.user.findFirst({
      where: { email, role: "ADMIN" },
      select: { id: true },
    });
    if (user) return user;
  }

  return prisma.user.findFirst({
    where: {
      role: "ADMIN",
      OR: [
        { email: { equals: parsed.username, mode: "insensitive" } },
        { name: { equals: parsed.username, mode: "insensitive" } },
      ],
    },
    select: { id: true },
  });
}

/**
 * Admin Panel iframe / new-tab SSO → DailyTalk /admin.
 */
export async function GET(request: Request) {
  const fail = new URL("/login", request.url);
  const key = hubApiKeyOrNull();
  if (!key) {
    return NextResponse.redirect(fail, { status: 302, headers: NO_STORE });
  }

  const url = new URL(request.url);
  const token = (url.searchParams.get("token") || "").trim();
  const product = (url.searchParams.get("product") || PRODUCT).trim();
  if (product !== PRODUCT || !token) {
    return NextResponse.redirect(fail, { status: 302, headers: NO_STORE });
  }

  const parsed = verifyEmbedSsoToken(token, PRODUCT, key);
  if (!parsed) {
    return NextResponse.redirect(fail, { status: 302, headers: NO_STORE });
  }

  const user = await resolveAdminUser(parsed);
  if (!user) {
    return NextResponse.redirect(fail, { status: 302, headers: NO_STORE });
  }

  const sessionCookie = await createHubSsoSession(user.id);

  const target = new URL(ADMIN_LANDING, request.url);
  const res = NextResponse.redirect(target.toString(), {
    status: 302,
    headers: NO_STORE,
  });
  res.cookies.set(sessionCookie.name, sessionCookie.value, {
    httpOnly: sessionCookie.httpOnly,
    sameSite: sessionCookie.sameSite,
    secure: sessionCookie.secure,
    path: sessionCookie.path,
    maxAge: sessionCookie.maxAge,
  });
  return res;
}
