import { Pressable, StyleSheet, Text, View } from "react-native";
import type { TabKey } from "../../types/domain";
import { colors } from "../../styles/theme";

type BottomTabsProps = {
  activeTab: TabKey;
  onChangeTab: (tab: TabKey) => void;
};

const tabs: Array<{ key: TabKey; label: string; icon: string }> = [
  { key: "home", label: "Home", icon: "🏠" },
  { key: "recipes", label: "Przepisy", icon: "📖" },
  { key: "shopping", label: "Lista zakupów", icon: "🛒" },
  { key: "settings", label: "Ustawienia", icon: "👤" },
];

export function BottomTabs({ activeTab, onChangeTab }: BottomTabsProps) {
  return (
    <View style={styles.bottomTabBar}>
      {tabs.map((tab) => {
        const active = tab.key === activeTab;

        return (
          <Pressable key={tab.key} onPress={() => onChangeTab(tab.key)} style={styles.tabButton}>
            <View style={[styles.tabInner, active && styles.tabInnerActive]}>
              <View style={[styles.tabBackground, active && styles.tabBackgroundActive]} />
              <View style={styles.tabContent}>
                <View style={styles.tabIconWrap}>
                  <Text style={[styles.tabIcon, active && styles.tabIconActive]}>{tab.icon}</Text>
                </View>
                <Text style={[styles.tabLabel, active && styles.tabLabelActive]} numberOfLines={1}>
                  {tab.label}
                </Text>
              </View>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bottomTabBar: {
    flexDirection: "row",
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 10,
    paddingBottom: 12,
    paddingHorizontal: 8,
    shadowColor: colors.shadow,
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: -4 },
    elevation: 12,
  },
  tabButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingVertical: 4,
    gap: 4,
  },
  tabInner: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 18,
    overflow: "hidden",
    backgroundColor: "transparent",
  },
  tabInnerActive: {
    backgroundColor: colors.accentSoft,
  },
  tabBackground: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 18,
    backgroundColor: "transparent",
  },
  tabBackgroundActive: {
    backgroundColor: colors.accentSoft,
  },
  tabContent: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  tabIconWrap: {
    width: 42,
    height: 32,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },
  tabIcon: {
    fontSize: 18,
    opacity: 0.55,
  },
  tabIconActive: {
    opacity: 1,
  },
  tabLabel: {
    fontSize: 11,
    color: colors.muted,
    fontWeight: "700",
  },
  tabLabelActive: {
    color: colors.accentDark,
  },
});
