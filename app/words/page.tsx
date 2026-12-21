import Page from "@/components/Page";
import WordsSec from "@/components/design/WordsSec";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta(
  "كلامه",
  "كلام محمد منير عن نفسه وعن الغنا، بالكلمات المنشورة.",
  "/words"
);

export default function WordsPage() {
  return (
    <Page title="كلامه">
      <WordsSec />
    </Page>
  );
}
