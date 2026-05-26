import { StyleSheet } from "react-native";
import { colors } from "../../common/styles/theme";

export const styles = StyleSheet.create({
  profileCard: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 12,
  },
  sectionCard: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionHeading: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 12,
  },
  avatarWrap: {
    width: 76,
    height: 76,
    borderRadius: 24,
    backgroundColor: colors.accentSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 24,
    fontWeight: "800",
    color: colors.accentDark,
  },
  helperText: {
    fontSize: 13,
    color: colors.muted,
  },
  bugReportForm: {
    gap: 14,
  },
  bugLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.muted,
    marginBottom: 2,
  },
  errorText: {
    color: colors.danger,
    fontSize: 13,
    marginTop: -6,
    marginBottom: 8,
  },
  successText: {
    color: colors.accentDark,
    fontSize: 13,
    fontWeight: "700",
  },
  reportBox: {
    marginTop: 12,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: "#F7F8F4",
    padding: 14,
  },
  reportBoxText: {
    color: colors.text,
    fontWeight: "700",
  },
  aboutText: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.text,
    fontWeight: "600",
    marginBottom: 8,
  },
  aboutDescription: {
    fontSize: 14,
    lineHeight: 21,
    color: colors.muted,
  },
});
