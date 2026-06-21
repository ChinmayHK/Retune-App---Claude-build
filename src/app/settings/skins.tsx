import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useSkin } from '../../context/SkinContext';

export default function SkinPickerScreen() {
  const { skin, skins, setSkinById } = useSkin();

  return (
    <View style={[styles.container, { backgroundColor: skin.colors.background }]}>
      <Text style={[styles.title, { color: skin.colors.text }]}>Skin Picker</Text>
      <Text style={[styles.description, { color: skin.colors.textSecondary }]}>
        These two are temporary placeholders, just to prove switching works end to end. The
        real six skins (Classic Winamp, Windows 95, Classic Mac OS, DOS Arcade, Nokia Snake,
        Arsenal Red) replace these in Phase 2.
      </Text>

      <View style={styles.list}>
        {skins.map((candidate) => {
          const isActive = candidate.id === skin.id;
          return (
            <Pressable
              key={candidate.id}
              onPress={() => setSkinById(candidate.id)}
              style={[
                styles.swatch,
                {
                  backgroundColor: candidate.colors.surface,
                  borderColor: isActive ? candidate.colors.primary : skin.colors.border,
                  borderWidth: isActive ? 3 : 1,
                },
              ]}
            >
              <Text style={{ color: candidate.colors.text, fontWeight: '600' }}>
                {candidate.name}
              </Text>
              {isActive && (
                <Text style={{ color: candidate.colors.textSecondary, marginTop: 4 }}>
                  Active
                </Text>
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  description: {
    fontSize: 15,
    lineHeight: 21,
  },
  list: {
    gap: 12,
    marginTop: 16,
  },
  swatch: {
    padding: 16,
    borderRadius: 8,
  },
});
