import ScreenStub from '../components/ScreenStub';

export default function HomeScreen() {
  return (
    <ScreenStub
      title="Home — Subscriptions"
      description="Your subscribed shows will list here. Empty for now — real data arrives in Phase 4."
      links={[
        { label: 'Go to Search', href: '/search' },
        { label: 'Go to Settings', href: '/settings' },
        { label: 'Preview a Show Detail page', href: '/show/sample-show-id' },
      ]}
    />
  );
}
