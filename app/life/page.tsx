import Page from "@/components/Page";
import LifeSec from "@/components/design/LifeSec";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta(
  "الحكاية",
  "من منشية النوبة في أسوان إلى القاهرة والمسرح: حكاية محمد منير من أول بيت غنا فيه لآخر حفلة.",
  "/life"
);

export default function LifePage() {
  return (
    <Page title="الحكاية">
      <LifeSec />
    </Page>
  );
}
