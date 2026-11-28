import { WeWinCatalog } from "@/components/dailytalk/wewin-catalog";
import { wewinModules } from "@/data/wewin-dailytalk";
import { canUsePracticeRooms } from "@/domain/access";
import { requireUser } from "@/server/http/page-guards";
import { DailyTalkLocked } from "./locked";

export default async function DailyTalkIndexPage() {
  const user = await requireUser();
  if (!canUsePracticeRooms(user)) return <DailyTalkLocked />;
  return <WeWinCatalog modules={wewinModules} />;
}
