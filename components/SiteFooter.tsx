import PointsEntryLink from "@/components/PointsEntryLink";
import SiteFoot from "@/components/SiteFoot";

/** フッター。形は6サイト共通の部品 SiteFoot、中身は content/site-foot.json */
export default function SiteFooter() {
  return (
    <SiteFoot
      brand={<p className="lb-wordmark ft-wordmark">manapick</p>}
      points={(link) => <PointsEntryLink entry="footer" href={link.href}>{link.label}</PointsEntryLink>}
    />
  );
}
