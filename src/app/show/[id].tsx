import { useLocalSearchParams } from 'expo-router';
import ScreenStub from '../../components/ScreenStub';

export default function ShowDetailScreen() {
  // This screen lives at /show/[id] — "id" comes from whatever was tapped
  // to get here. Real episode lists arrive in Phase 4.
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <ScreenStub
      title="Show Detail"
      description={`Episode list for show "${id}" will appear here once subscriptions are built in Phase 4.`}
      links={[{ label: 'Preview the Player', href: '/player' }]}
    />
  );
}
