import { NextResponse } from "next/server";
import {
  isLearnerFilter,
  isLearnerSort,
  dashboardCounts,
  listLearners,
  staffList,
} from "@/server/admin";
import { listActivityGroups } from "@/server/activity";
import { requireHubBearer } from "@/server/http/hub-auth";
import { Problem } from "@/lib/errors";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };
const SECTIONS = ["overview", "learners", "staff", "activity"] as const;
type Section = (typeof SECTIONS)[number];

function isSection(value: string): value is Section {
  return (SECTIONS as readonly string[]).includes(value);
}

function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: NO_STORE });
}

function leanLearner(row: Awaited<ReturnType<typeof listLearners>>[number]) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    role: row.role,
    status: row.status,
    packageName: row.packageName,
    activatedAt: row.activatedAt?.toISOString() ?? null,
    accessEndsAt: row.accessEndsAt?.toISOString() ?? null,
    createdAt: row.createdAt.toISOString(),
    lastStudied: row.lastStudied,
    sessionsDone: row.sessionsDone,
    supportReasons: row.supportReasons,
    zaloWarning: row.zaloWarning,
    consultant: row.consultant ? { id: row.consultant.id, name: row.consultant.name } : null,
  };
}

/**
 * Lean Admin Panel console data for DailyTalk.
 * GET /api/hub/admin?section=overview|learners|staff|activity
 * Auth: Authorization: Bearer <WEWIN_HUB_API_KEY>
 */
export async function GET(request: Request) {
  try {
    requireHubBearer(request);
    const url = new URL(request.url);
    const sectionRaw = (url.searchParams.get("section") || "overview").trim();
    if (!isSection(sectionRaw)) {
      return json({ code: "INVALID_SECTION" }, 400);
    }
    const generatedAt = new Date().toISOString();

    if (sectionRaw === "overview") {
      const counts = await dashboardCounts();
      return json({
        generatedAt,
        section: "overview",
        stats: {
          leads: counts.leads,
          active: counts.active,
          paused: counts.paused,
          support: counts.support.length,
        },
        supportPreview: counts.support.slice(0, 15).map((l) => ({
          id: l.id,
          name: l.name,
          consultantName: l.consultant?.name ?? null,
          supportReasons: l.supportReasons,
        })),
      });
    }

    if (sectionRaw === "learners") {
      const filter = isLearnerFilter(url.searchParams.get("filter"))
        ? (url.searchParams.get("filter") as string)
        : "all";
      const sort = isLearnerSort(url.searchParams.get("sort"))
        ? (url.searchParams.get("sort") as string)
        : "newest";
      const q = url.searchParams.get("q")?.trim() ?? "";
      const c = url.searchParams.get("c")?.trim() ?? "";
      const rows = await listLearners(
        filter as Parameters<typeof listLearners>[0],
        q,
        c,
        sort as Parameters<typeof listLearners>[3],
      );
      return json({
        generatedAt,
        section: "learners",
        items: rows.map(leanLearner),
        total: rows.length,
      });
    }

    if (sectionRaw === "staff") {
      const rows = await staffList();
      return json({
        generatedAt,
        section: "staff",
        items: rows.map((s) => ({
          id: s.id,
          name: s.name,
          email: s.email,
          role: s.role,
          createdAt: s.createdAt.toISOString(),
          learnerCount: s._count.learners,
        })),
      });
    }

    const q = url.searchParams.get("q")?.trim() || undefined;
    const from = url.searchParams.get("from")?.trim() || undefined;
    const to = url.searchParams.get("to")?.trim() || undefined;
    const takeRaw = Number(url.searchParams.get("take") || 400);
    const take = Number.isFinite(takeRaw) ? Math.min(Math.max(takeRaw, 1), 800) : 400;
    const groups = await listActivityGroups({ q, from, to }, take);
    return json({
      generatedAt,
      section: "activity",
      groups: groups.map((g) => ({
        key: g.key,
        userId: g.userId,
        learnerId: g.learnerId,
        userName: g.userName,
        userEmail: g.userEmail,
        total: g.total,
        latest: {
          id: g.latest.id,
          action: g.latest.action,
          label: g.latest.label,
          detail: g.latest.detail,
          ip: g.latest.ip,
          createdAt: g.latest.createdAt.toISOString(),
        },
        older: g.older.slice(0, 40).map((e) => ({
          id: e.id,
          action: e.action,
          label: e.label,
          detail: e.detail,
          ip: e.ip,
          createdAt: e.createdAt.toISOString(),
        })),
      })),
    });
  } catch (error) {
    if (error instanceof Problem) {
      return json({ code: error.message === "Unauthorized" ? "UNAUTHORIZED" : "HUB_ERROR", error: error.message }, error.status);
    }
    console.error("[api/hub/admin]", error);
    return json({ code: "SERVER_ERROR" }, 500);
  }
}
