import { StyleSheet, TextInput, type TextInputProps } from "react-native";
import { colors, radius } from "../../styles/theme";

type AppInputProps = TextInputProps;

export function AppInput(props: AppInputProps) {
  return (
    <TextInput
      placeholderTextColor={colors.muted}
      style={[styles.input, props.multiline && styles.multiline, props.style]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    borderRadius: radius.md,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: "#F7F8F4",
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    fontSize: 15,
  },
  multiline: {
    minHeight: 108,
    textAlignVertical: "top",
  },
});
