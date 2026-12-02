import { daysLeft } from "@/domain/access";
import type { Role } from "@/generated/prisma/client";
import { formatVnDate, vnDate } from "@/lib/time";

export type LearnerTableRow = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  role: Role;
  status: "LEAD" | "ACTIVE" | "PAUSED" | "EXPIRED";
  statusLabel: string;
  packageName: string | null;
  accessEndsAt: string | null;
  accessEndsLabel: string | null;
  daysLeft: number | null;
  positionLine: string | null;
  industryLine: string | null;
  sessionsDone: number;
  lastStudiedLabel: string | null;
  notes: string;
  createdAtLabel: string;
};

/** Serialize server learner rows for the client table (dates as ISO / display strings). */
export function toLearnerTableRow(
  learner: {
    id: string;
    name: string;
    email: string;
    phone: string | null;
    role: LearnerTableRow["role"];
    status: LearnerTableRow["status"];
    packageName: string | null;
    accessEndsAt: Date | null;
    sessionsDone: number;
    lastStudied: string | null;
    supportReasons: string[];
    zaloWarning: string | null;
    createdAt: Date;
  },
  opts: {
    statusLabel: string;
    positionLine: string | null;
    industryLine: string | null;
  },
): LearnerTableRow {
  const left = daysLeft(learner.accessEndsAt);
  return {
    id: learner.id,
    name: learner.name,
    email: learner.email,
    phone: learner.phone,
    role: learner.role,
    status: learner.status,
    statusLabel: opts.statusLabel,
    packageName: learner.packageName,
    accessEndsAt: learner.accessEndsAt ? learner.accessEndsAt.toISOString() : null,
    accessEndsLabel: learner.accessEndsAt ? formatVnDate(vnDate(learner.accessEndsAt)) : null,
    daysLeft: left,
    positionLine: opts.positionLine,
    industryLine: opts.industryLine,
    sessionsDone: learner.sessionsDone,
    lastStudiedLabel: learner.lastStudied ? formatVnDate(learner.lastStudied) : null,
    notes: [...learner.supportReasons, ...(learner.zaloWarning ? [learner.zaloWarning] : [])].join(" · ") || "—",
    createdAtLabel: formatVnDate(vnDate(learner.createdAt)),
  };
}
