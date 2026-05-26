import { StyleSheet, Text, View } from "react-native";
import { colors } from "../../styles/theme";

export function MetaPill({ label }: { label: string }) {
  return (
    <View style={styles.pill}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: colors.accentSoft,
  },
  text: {
    color: colors.accentDark,
    fontWeight: "700",
    fontSize: 12,
  },
});
