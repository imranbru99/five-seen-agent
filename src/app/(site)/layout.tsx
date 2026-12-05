import { SiteFrame } from "@/components/shells";
import { publicBrand } from "@/lib/settings";
import { getSessionUser } from "@/server/session";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser().catch(() => null);
  const brand = await publicBrand().catch(() => ({
    companyName: "Five Seen",
    supportEmail: "hello@fiveseen.test",
    deskName: "Daylight desk",
    seenEnabled: true,
  }));
  return (
    <SiteFrame user={user} supportEmail={brand.supportEmail}>
      {children}
    </SiteFrame>
  );
}
