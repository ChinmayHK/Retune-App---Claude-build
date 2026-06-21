import ScreenStub from '../../components/ScreenStub';

export default function SettingsScreen() {
  return (
    <ScreenStub
      title="Settings"
      description="App-wide settings will live here."
      links={[{ label: 'Go to Skin Picker', href: '/settings/skins' }]}
    />
  );
}
