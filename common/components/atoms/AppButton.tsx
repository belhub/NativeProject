import { Pressable, StyleSheet, Text } from "react-native";
import { colors, radius } from "../../styles/theme";

type ButtonVariant = "primary" | "secondary" | "danger";

type AppButtonProps = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
};

export function AppButton({ label, onPress, variant = "primary" }: AppButtonProps) {
  return (
    <Pressable style={[styles.button, styles[variant]]} onPress={onPress}>
      <Text style={[styles.text, styles[`${variant}Text`]]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: radius.md,
    paddingVertical: 14,
    alignItems: "center",
    borderWidth: 1,
  },
  text: {
    fontSize: 15,
    fontWeight: "800",
  },
  primary: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  primaryText: {
    color: colors.surface,
  },
  secondary: {
    backgroundColor: "#F7F8F4",
    borderColor: colors.border,
  },
  secondaryText: {
    color: colors.accentDark,
  },
  danger: {
    backgroundColor: "#F7F0F0",
    borderColor: "#F2DADA",
  },
  dangerText: {
    color: colors.danger,
  },
});
