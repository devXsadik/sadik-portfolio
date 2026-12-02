import EntryList from '@/components/admin/EntryList';

export const metadata = { title: 'Projects' };

export default function Page() {
  return <EntryList collection="projects" />;
}
