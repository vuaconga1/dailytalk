import { WeWinCatalog } from "@/components/dailytalk/wewin-catalog";
import { wewinModules } from "@/data/wewin-dailytalk";
import { hasActiveAccess } from "@/domain/access";
import { requireUser } from "@/server/http/page-guards";
import { DailyTalkLocked } from "./locked";

export default async function DailyTalkIndexPage() {
  const user = await requireUser();
  if (!hasActiveAccess(user)) return <DailyTalkLocked />;
  return <WeWinCatalog modules={wewinModules} />;
}
