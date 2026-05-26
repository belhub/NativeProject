import { Pressable, StyleSheet, Text } from "react-native";
import { colors } from "../../styles/theme";

type TypeChipProps = {
  label: string;
  active: boolean;
  onPress: () => void;
};

export function TypeChip({ label, active, onPress }: TypeChipProps) {
  return (
    <Pressable style={[styles.chip, active && styles.chipActive]} onPress={onPress}>
      <Text style={[styles.text, active && styles.textActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: "#F7F8F4",
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  text: {
    color: colors.text,
    fontSize: 13,
    fontWeight: "700",
  },
  textActive: {
    color: colors.surface,
  },
});
