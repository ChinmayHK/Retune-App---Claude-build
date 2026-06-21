import { createContext, useContext, useMemo, useState, ReactNode } from 'react';

export type SkinColors = {
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  primary: string;
  border: string;
};

export type Skin = {
  id: string;
  name: string;
  colors: SkinColors;
};

// PLACEHOLDER SKINS — Phase 1 only.
// These exist purely to prove the skin-switching wiring works end to end.
// Phase 2 deletes these and replaces them with the real six skins:
// Classic Winamp, Windows 95, Classic Mac OS, DOS Arcade, Nokia Snake, Arsenal Red.
const placeholderSkins: Skin[] = [
  {
    id: 'placeholder-light',
    name: 'Placeholder — Light',
    colors: {
      background: '#F5F5F5',
      surface: '#FFFFFF',
      text: '#1A1A1A',
      textSecondary: '#666666',
      primary: '#3B3B3B',
      border: '#CCCCCC',
    },
  },
  {
    id: 'placeholder-dark',
    name: 'Placeholder — Dark',
    colors: {
      background: '#1A1A1A',
      surface: '#262626',
      text: '#F5F5F5',
      textSecondary: '#AAAAAA',
      primary: '#E0E0E0',
      border: '#3D3D3D',
    },
  },
];

type SkinContextValue = {
  skin: Skin;
  skins: Skin[];
  setSkinById: (id: string) => void;
};

const SkinContext = createContext<SkinContextValue | undefined>(undefined);

export function SkinProvider({ children }: { children: ReactNode }) {
  const [skinId, setSkinId] = useState(placeholderSkins[0].id);

  const value = useMemo<SkinContextValue>(() => {
    const activeSkin =
      placeholderSkins.find((candidate) => candidate.id === skinId) ?? placeholderSkins[0];

    return {
      skin: activeSkin,
      skins: placeholderSkins,
      setSkinById: setSkinId,
    };
  }, [skinId]);

  return <SkinContext.Provider value={value}>{children}</SkinContext.Provider>;
}

// Every screen calls this to read the current skin's colors.
export function useSkin() {
  const context = useContext(SkinContext);
  if (!context) {
    throw new Error('useSkin must be called from inside a SkinProvider');
  }
  return context;
}
