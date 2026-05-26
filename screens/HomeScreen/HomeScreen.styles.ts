import { StyleSheet } from "react-native";
import { colors } from "../../common/styles/theme";

export const styles = StyleSheet.create({
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: 28,
    padding: 22,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden",
  },
  heroGlow: {
    position: "absolute",
    top: -36,
    right: -16,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.accentSoft,
  },
  heroIconWrap: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: colors.accentSoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },
  heroIcon: {
    fontSize: 28,
  },
  sectionTag: {
    fontSize: 12,
    letterSpacing: 1.2,
    textTransform: "uppercase",
    color: colors.accent,
    fontWeight: "800",
  },
  heroTitle: {
    marginTop: 8,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: "800",
    color: colors.text,
    letterSpacing: -0.9,
  },
  heroDescription: {
    marginTop: 12,
    fontSize: 15,
    lineHeight: 22,
    color: colors.muted,
  },
  dotsRow: {
    marginTop: 18,
    flexDirection: "row",
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#CBD3C7",
  },
  dotActive: {
    width: 24,
    backgroundColor: colors.accent,
  },
  infoGrid: {
    gap: 12,
  },
});
