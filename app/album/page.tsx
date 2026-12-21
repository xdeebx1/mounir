import { redirect } from "next/navigation";

/** The albums live on their own page now; /album was the old index. */
export default function AlbumIndex() {
  redirect("/albums");
}
