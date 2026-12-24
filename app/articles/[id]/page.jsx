import { ArticleDetail } from "@/components/board";
export default async function ArticlePage({ params }) {
  const { id } = await params;
  return <ArticleDetail id={id} />;
}
