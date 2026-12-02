import EntryList from '@/components/admin/EntryList';

export const metadata = { title: 'Posts' };

export default function Page() {
  return <EntryList collection="posts" />;
}
