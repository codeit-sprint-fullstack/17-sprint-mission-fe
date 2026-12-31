import { ArticleEditor } from "@/components/board";
export default async function EditArticlePage({ params }) {
  const { id } = await params;
  return <ArticleEditor id={id} />;
}
