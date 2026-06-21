import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SkinProvider, useSkin } from '../context/SkinContext';

export default function RootLayout() {
  return (
    <SkinProvider>
      <RootNavigator />
    </SkinProvider>
  );
}

// Split out so it can call useSkin() — that hook only works *inside*
// SkinProvider, not in the same component that renders the provider.
function RootNavigator() {
  const { skin } = useSkin();

  return (
    <>
      <StatusBar style={skin.id === 'placeholder-dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: skin.colors.surface },
          headerTintColor: skin.colors.text,
          contentStyle: { backgroundColor: skin.colors.background },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Retune' }} />
        <Stack.Screen name="search" options={{ title: 'Search' }} />
        <Stack.Screen name="show/[id]" options={{ title: 'Show' }} />
        <Stack.Screen
          name="player"
          options={{ title: 'Now Playing', presentation: 'modal' }}
        />
        <Stack.Screen name="settings/index" options={{ title: 'Settings' }} />
        <Stack.Screen name="settings/skins" options={{ title: 'Skin Picker' }} />
      </Stack>
    </>
  );
}
