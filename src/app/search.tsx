import ScreenStub from '../components/ScreenStub';

export default function SearchScreen() {
  return (
    <ScreenStub
      title="Search"
      description="The podcast search bar lives here once the Podcast Index API is wired up in Phase 3."
      links={[{ label: 'Preview a Show Detail page', href: '/show/sample-show-id' }]}
    />
  );
}
