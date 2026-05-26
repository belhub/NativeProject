import { StyleSheet, Text, View } from "react-native";
import type { TabKey } from "../../types/domain";
import { colors } from "../../styles/theme";

const tabLabels: Record<TabKey, string> = {
  home: "Home",
  recipes: "Przepisy",
  shopping: "Lista zakupów",
  settings: "Ustawienia",
};

export function AppHeader({ activeTab }: { activeTab: TabKey }) {
  return null;
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 18,
    paddingHorizontal: 20,
    paddingBottom: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: colors.text,
    letterSpacing: -0.5,
  },
  subtitle: {
    marginTop: 4,
    fontSize: 13,
    color: colors.muted,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.accentDark,
  },
});
