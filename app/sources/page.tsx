import Page from "@/components/Page";
import SourcesSec from "@/components/design/SourcesSec";
import { pageMeta } from "@/lib/page-meta";

/* One version of the sources, the same one the section shows: the page renders
   the section itself, so the two can never disagree again. */
export const metadata = pageMeta(
  "المصادر",
  "مصدر كل صورة وبوستر وغلاف وأغنية على الموقع، وحقوق كل واحدة.",
  "/sources"
);

export default function SourcesPage() {
  return (
    <Page title="المصادر">
      <SourcesSec />
    </Page>
  );
}
