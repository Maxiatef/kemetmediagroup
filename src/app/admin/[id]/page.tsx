import ArticleEditor from "@/components/admin/ArticleEditor";

export default async function EditArticle({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ArticleEditor id={Number(id)} />;
}
