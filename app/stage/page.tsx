import Page from "@/components/Page";
import StageSec from "@/components/design/StageSec";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta(
  "السينما",
  "أفلام ومسرحيات ومسلسلات محمد منير، ولكل عمل صفحته.",
  "/stage"
);

export default function StagePage() {
  return (
    <Page title="السينما">
      <StageSec />
    </Page>
  );
}
