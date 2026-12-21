import Page from "@/components/Page";
import RoadSec from "@/components/design/RoadSec";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta(
  "المشوار",
  "محطات مشوار محمد منير سنة بسنة، من ١٩٥٤ لـ٢٠٢٦.",
  "/road"
);

export default function RoadPage() {
  return (
    <Page title="المشوار">
      <RoadSec />
    </Page>
  );
}
