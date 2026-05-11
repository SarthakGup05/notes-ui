import { BlurView } from "expo-blur";
import React, { useState, useMemo } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  useColorScheme,
  useWindowDimensions,
  View,
  ViewStyle,
  TextStyle,
  StatusBar,
} from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient"; // Added for depth

const NOTES_DATA = [
  {
    id: "1",
    title: "Project Alpha Architecture",
    snippet:
      "Need to finalize the database schema by Friday. Moving to NoSQL for chat scalability.",
    date: "MAY 10",
  },
  {
    id: "2",
    title: "Grocery List",
    snippet:
      "Almond milk, eggs, spinach, avocados, chicken breast, and whole wheat bread.",
    date: "MAY 9",
  },
  {
    id: "3",
    title: "React Native Rules",
    snippet:
      "Must use StyleSheet.compose and useWindowDimensions. No inline styles allowed.",
    date: "MAY 8",
  },
  {
    id: "4",
    title: "App Ideas 2026",
    snippet:
      "AI-powered recipe generator that uses ingredients left in your fridge.",
    date: "MAY 5",
  },
];

const darkTheme = {
  background: "#020617",
  surface: "#1e293b",
  textPrimary: "#f8fafc",
  textSecondary: "#94a3b8",
  accent: "#38bdf8",
  cardBg: "rgba(30, 41, 59, 0.5)",
  border: "rgba(255, 255, 255, 0.1)",
  gradient: ["#0f172a", "#020617"] as const,
};

const lightTheme = {
  background: "#f8fafc",
  surface: "#FFFFFF",
  textPrimary: "#0f172a",
  textSecondary: "#64748b",
  accent: "#0ea5e9",
  cardBg: "rgba(255, 255, 255, 0.7)",
  border: "rgba(0, 0, 0, 0.05)",
  gradient: ["#f1f5f9", "#f8fafc"] as const,
};

const NoteListScreen = () => {
  const systemColorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(systemColorScheme === "dark");
  const theme = isDarkMode ? darkTheme : lightTheme;
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;
  const [searchQuery, setSearchQuery] = useState("");

  const filteredNotes = useMemo(() => {
    return NOTES_DATA.filter(
      (note) =>
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.snippet.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [searchQuery]);

  const renderNoteCard = ({ item }: { item: (typeof NOTES_DATA)[0] }) => (
    <Pressable
      style={({ pressed }) => [
        styles.cardWrapper,
        { transform: [{ scale: pressed ? 0.98 : 1 }] },
      ]}
    >
      <BlurView
        intensity={isDarkMode ? 30 : 60}
        tint={isDarkMode ? "dark" : "light"}
        style={[styles.glassCard, { borderColor: theme.border }]}
      >
        <View style={styles.cardHeaderRow}>
          <View
            style={[styles.categoryDot, { backgroundColor: theme.accent }]}
          />
          <Text
            style={[styles.noteTitle, { color: theme.textPrimary }]}
            numberOfLines={1}
          >
            {item.title}
          </Text>
          <Feather
            name="arrow-up-right"
            size={18}
            color={theme.textSecondary}
          />
        </View>

        <Text
          style={[styles.noteSnippet, { color: theme.textSecondary }]}
          numberOfLines={2}
        >
          {item.snippet}
        </Text>

        <View style={styles.cardFooter}>
          <Text style={[styles.noteDate, { color: theme.textSecondary }]}>
            {item.date}
          </Text>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>JD</Text>
          </View>
        </View>
      </BlurView>
    </Pressable>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />

      {/* Background Decorative Element */}
      <View
        style={[
          styles.decoCircle,
          { backgroundColor: theme.accent, opacity: isDarkMode ? 0.1 : 0.05 },
        ]}
      />

      <View style={[styles.headerContainer, isTablet && styles.tabletHeader]}>
        <View style={styles.headerTopRow}>
          <View>
            <Text
              style={[styles.headerGreeting, { color: theme.textSecondary }]}
            >
              Hello
            </Text>
            <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>
              My Notes
            </Text>
          </View>

          <View
            style={[
              styles.themeToggle,
              { backgroundColor: theme.cardBg, borderColor: theme.border },
            ]}
          >
            <Pressable
              onPress={() => setIsDarkMode(!isDarkMode)}
              style={styles.toggleInner}
            >
              <Feather
                name={isDarkMode ? "moon" : "sun"}
                size={20}
                color={isDarkMode ? theme.accent : "#f59e0b"}
              />
            </Pressable>
          </View>
        </View>

        <View
          style={[
            styles.searchWrapper,
            { backgroundColor: theme.cardBg, borderColor: theme.border },
          ]}
        >
          <Feather name="search" size={20} color={theme.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: theme.textPrimary }]}
            placeholder="Search your thoughts..."
            placeholderTextColor={theme.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <FlatList
        data={filteredNotes}
        keyExtractor={(item) => item.id}
        renderItem={renderNoteCard}
        contentContainerStyle={[
          styles.listContent,
          isTablet && styles.tabletListContent,
        ]}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyTitle, { color: theme.textSecondary }]}>
              Clean slate.
            </Text>
          </View>
        }
      />

      {/* Floating Action Button */}
      <Pressable style={[styles.fab, { backgroundColor: theme.accent }]}>
        <Feather name="plus" size={24} color="white" />
      </Pressable>
    </View>
  );
};

export default NoteListScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },
  decoCircle: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    top: -50,
    right: -50,
  },
  headerContainer: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
  },
  tabletHeader: { paddingHorizontal: 60 },
  headerTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  headerGreeting: {
    fontSize: 14,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  themeToggle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  toggleInner: { padding: 8 },
  searchWrapper: {
    flexDirection: "row",
    alignItems: "center",
    height: 54,
    borderRadius: 16,
    paddingHorizontal: 16,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    fontWeight: "500",
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
  tabletListContent: { paddingHorizontal: 60 },
  separator: { height: 16 },
  cardWrapper: {
    borderRadius: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 3,
  },
  glassCard: {
    padding: 20,
    borderRadius: 24,
    borderWidth: 1,
    overflow: "hidden",
  },
  cardHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  categoryDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 10,
  },
  noteTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: "700",
  },
  noteSnippet: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 20,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  noteDate: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
  },
  avatarCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "rgba(120, 120, 120, 0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#888",
  },
  fab: {
    position: "absolute",
    bottom: 30,
    right: 30,
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    shadowColor: "#0ea5e9",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
  },
  emptyContainer: {
    alignItems: "center",
    marginTop: 100,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "500",
  },
});
