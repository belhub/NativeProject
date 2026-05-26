import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import type { Recipe } from "../../../common";
import { colors } from "../../../common";

export function RecipeCard({ recipe, onPress }: { recipe: Recipe; onPress: () => void }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={{ uri: recipe.image }} style={styles.image} />
      <View style={styles.body}>
        <View style={styles.topRow}>
          <Text style={styles.title}>{recipe.name}</Text>
          <Text style={styles.typePill}>{recipe.type}</Text>
        </View>
        <Text style={styles.meta}>{recipe.prepTime} min przygotowania</Text>
        <Text style={styles.metaMuted}>{recipe.servings} porcje</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    backgroundColor: colors.surface,
    borderRadius: 24,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.border,
  },
  image: {
    width: "100%",
    height: 220,
    backgroundColor: "#E7ECE6",
  },
  body: {
    padding: 16,
    gap: 6,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 12,
  },
  title: {
    flex: 1,
    fontSize: 19,
    lineHeight: 24,
    fontWeight: "800",
    color: colors.text,
  },
  typePill: {
    fontSize: 11,
    textTransform: "uppercase",
    fontWeight: "800",
    color: colors.accentDark,
    backgroundColor: colors.accentSoft,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  meta: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.text,
  },
  metaMuted: {
    fontSize: 13,
    color: colors.muted,
  },
});
