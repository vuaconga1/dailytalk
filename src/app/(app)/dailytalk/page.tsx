import { WeWinCatalog } from "@/components/dailytalk/wewin-catalog";
import { wewinModules } from "@/data/wewin-dailytalk";
import { canUsePracticeRooms, isVip, PAYMENT_ENABLED } from "@/domain/access";
import { requireUser } from "@/server/http/page-guards";
import { DailyTalkLocked } from "./locked";

export default async function DailyTalkIndexPage() {
  const user = await requireUser();
  if (!canUsePracticeRooms(user)) return <DailyTalkLocked offerPayment={PAYMENT_ENABLED && !isVip(user.role)} />;
  return <WeWinCatalog modules={wewinModules} />;
}
