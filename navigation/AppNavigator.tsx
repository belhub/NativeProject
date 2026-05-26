import { useState } from "react";
import { Platform, StatusBar, StyleSheet, View } from "react-native";
import { BottomTabs, colors, type TabKey } from "../common";
import { HomeScreen, RecipesScreen, SettingsScreen, ShoppingListScreen } from "../screens";

export function AppNavigator() {
  const [activeTab, setActiveTab] = useState<TabKey>("home");

  const renderScreen = () => {
    switch (activeTab) {
      case "home":
        return <HomeScreen onStartRecipes={() => setActiveTab("recipes")} />;
      case "recipes":
        return <RecipesScreen onGoShopping={() => setActiveTab("shopping")} />;
      case "shopping":
        return <ShoppingListScreen />;
      case "settings":
        return <SettingsScreen />;
      default:
        return null;
    }
  };

  return (
    <View style={styles.appShell}>
      <View style={styles.contentWrap}>{renderScreen()}</View>
      <BottomTabs activeTab={activeTab} onChangeTab={setActiveTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  appShell: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: Platform.OS === "android" ? (StatusBar.currentHeight ?? 0) + 8 : 12,
  },
  contentWrap: {
    flex: 1,
  },
});
