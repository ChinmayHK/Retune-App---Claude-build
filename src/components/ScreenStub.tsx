import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { useSkin } from '../context/SkinContext';

type StubLink = {
  label: string;
  href: string;
};

type ScreenStubProps = {
  title: string;
  description: string;
  links?: StubLink[];
};

// A shared placeholder screen. Every Phase 1 screen renders one of these.
// Because they all read colors from useSkin(), switching the active skin
// changes every screen at once — proving the wiring works before Phase 2
// builds the real skins.
export default function ScreenStub({ title, description, links = [] }: ScreenStubProps) {
  const { skin } = useSkin();

  return (
    <View style={[styles.container, { backgroundColor: skin.colors.background }]}>
      <Text style={[styles.title, { color: skin.colors.text }]}>{title}</Text>
      <Text style={[styles.description, { color: skin.colors.textSecondary }]}>
        {description}
      </Text>

      {links.length > 0 && (
        <View style={styles.linkList}>
          {links.map((link) => (
            <Link key={link.href} href={link.href as any} asChild>
              <Pressable
                style={StyleSheet.flatten([
                  styles.button,
                  { backgroundColor: skin.colors.primary, borderColor: skin.colors.border },
                ])}
              >
                <Text style={[styles.buttonText, { color: skin.colors.background }]}>
                  {link.label}
                </Text>
              </Pressable>
            </Link>
          ))}
        </View>
      )}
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
  linkList: {
    gap: 12,
    marginTop: 16,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center',
  },
  buttonText: {
    fontWeight: '600',
  },
});
