import EntryEditor from '@/components/admin/EntryEditor';

export const metadata = { title: 'Edit' };

export default async function Page({ params }) {
  const { slug } = await params;
  return <EntryEditor key={slug} collection="projects" slug={slug} />;
}
