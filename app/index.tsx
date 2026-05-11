import React, { useState, useCallback } from 'react';
import {
  useColorScheme,
  useWindowDimensions,
  StyleSheet,
  View,
  Text,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

// Components
import NoteListScreen from './src/screens/NoteListscreen';
import NoteEditorScreen from './src/screens/Noteeditorscreen';

// Types 
type ScreenState = 'list' | 'editor';

export default function App() {
  const systemColorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(systemColorScheme === 'dark');
  const { width } = useWindowDimensions();
  
  const [activeScreen, setActiveScreen] = useState<ScreenState>('list');

  // Logic setup
  const isDark = isDarkMode;
  const isTablet = width >= 768;
  const theme = isDark ? THEME.dark : THEME.light;

  // Handlers
  const handleTabPress = useCallback((screen: ScreenState) => {
    setActiveScreen(screen);
  }, []);

  // UI Composites
  const containerStyle = StyleSheet.compose(styles.root, { 
    backgroundColor: theme.background 
  });

  return (
    <SafeAreaView style={containerStyle} edges={['top', 'left', 'right']}>
      <StatusBar style={isDark ? 'light' : 'dark'} />

      {/* Navigation Segment - Styled like a modern segmented control */}
      <View style={[styles.navWrapper, isTablet && styles.tabletNav]}>
        <View style={[styles.segmentedControl, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <NavTab 
            label="All Notes" 
            isActive={activeScreen === 'list'} 
            onPress={() => handleTabPress('list')}
            theme={theme}
          />
          <NavTab 
            label="Editor" 
            isActive={activeScreen === 'editor'} 
            onPress={() => handleTabPress('editor')}
            theme={theme}
          />
        </View>
      </View>

      <View style={styles.mainContent}>
        {activeScreen === 'list' ? (
          <NoteListScreen 
            isDarkMode={isDarkMode} 
            toggleTheme={() => setIsDarkMode(!isDarkMode)} 
          />
        ) : (
          <NoteEditorScreen isDarkMode={isDarkMode} />
        )}
      </View>
    </SafeAreaView>
  );
}

/**
 * Sub-component for navigation tabs to keep the main render method clean
 */
const NavTab = ({ label, isActive, onPress, theme }: any) => (
  <Pressable 
    onPress={onPress}
    style={({ pressed }) => [
      styles.tabBase,
      isActive && { backgroundColor: theme.accent },
      pressed && { opacity: 0.8 }
    ]}
  >
    <Text style={[
      styles.tabText, 
      { color: isActive ? '#fff' : theme.textSecondary }
    ]}>
      {label}
    </Text>
  </Pressable>
);

// --- Styling Design System ---
const THEME = {
  dark: {
    background: '#020617',
    surface: '#0f172a',
    textPrimary: '#f8fafc',
    textSecondary: '#94a3b8',
    accent: '#3b82f6',
    border: '#1e293b',
  },
  light: {
    background: '#f8fafc',
    surface: '#ffffff',
    textPrimary: '#0f172a',
    textSecondary: '#64748b',
    accent: '#2563eb',
    border: '#e2e8f0',
  }
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  navWrapper: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    alignItems: 'center',
    zIndex: 10,
    elevation: 10,
  },
  tabletNav: {
    paddingVertical: 20,
  },
  segmentedControl: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 12,
    borderWidth: 1,
    width: '100%',
    maxWidth: 400,
  },
  tabBase: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  mainContent: {
    flex: 1,
    width: '100%',
    maxWidth: 1000,
    alignSelf: 'center',
  }
});