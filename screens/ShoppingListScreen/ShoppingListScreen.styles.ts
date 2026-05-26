import { StyleSheet } from "react-native";
import { colors } from "../../common/styles/theme";

export const styles = StyleSheet.create({
  sectionCard: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 12,
  },
  sectionHeading: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 12,
  },
  quantityRow: {
    flexDirection: "row",
    gap: 12,
    alignItems: "flex-start",
  },
  quantityInput: {
    flex: 1,
  },
  unitDropdown: {
    flex: 0.5,
  },
  unitButton: {
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 14,
    backgroundColor: "#F7F8F4",
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  unitButtonText: {
    fontSize: 14,
    color: colors.text,
    fontWeight: "600",
  },
  dropdownChevron: {
    color: colors.muted,
    fontSize: 12,
  },
  unitMenu: {
    position: "absolute",
    top: 54,
    left: 0,
    right: 0,
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden",
    zIndex: 100,
  },
  unitOption: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  unitOptionText: {
    fontSize: 13,
    color: colors.text,
    fontWeight: "500",
  },
  errorText: {
    color: colors.danger,
    fontSize: 12,
    marginTop: -6,
    marginBottom: 6,
  },
  listSection: {
    gap: 12,
  },
  helperText: {
    fontSize: 13,
    color: colors.muted,
  },
});
