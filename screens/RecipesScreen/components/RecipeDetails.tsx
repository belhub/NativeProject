import { Image, StyleSheet, Text, View } from "react-native";
import { AppButton, MetaPill, colors, type Recipe } from "../../../common";

export function RecipeDetails({ recipe, onAddIngredients }: { recipe: Recipe; onAddIngredients: () => void }) {
  return (
    <>
      <View style={styles.detailImageWrap}>
        <Image source={{ uri: recipe.image }} style={styles.detailImage} />
        <View style={styles.detailImageOverlay} />
      </View>

      <Text style={styles.detailTitle}>{recipe.name}</Text>
      <View style={styles.detailMetaRow}>
        <MetaPill label={`${recipe.prepTime} min`} />
        <MetaPill label={`${recipe.servings} porcje`} />
        <MetaPill label={recipe.type} />
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionHeading}>Składniki</Text>
        {recipe.ingredients.map((ingredient) => (
          <View key={ingredient.name} style={styles.ingredientRow}>
            <View style={styles.ingredientBullet} />
            <View style={styles.ingredientTextWrap}>
              <Text style={styles.ingredientName}>{ingredient.name}</Text>
              {ingredient.quantity ? <Text style={styles.ingredientQuantity}>{ingredient.quantity}</Text> : null}
            </View>
          </View>
        ))}
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionHeading}>Instrukcja</Text>
        {recipe.steps.map((step, index) => (
          <View key={step} style={styles.stepRow}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>{index + 1}</Text>
            </View>
            <Text style={styles.stepText}>{step}</Text>
          </View>
        ))}
      </View>

      <AppButton label="Dodaj składniki do listy zakupów" onPress={onAddIngredients} />
    </>
  );
}

const styles = StyleSheet.create({
  detailImageWrap: {
    borderRadius: 28,
    overflow: "hidden",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  detailImage: {
    width: "100%",
    height: 260,
  },
  detailImageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(28, 35, 48, 0.08)",
  },
  detailTitle: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "800",
    color: colors.text,
    letterSpacing: -0.8,
  },
  detailMetaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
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
  ingredientRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    paddingVertical: 8,
  },
  ingredientBullet: {
    marginTop: 6,
    width: 9,
    height: 9,
    borderRadius: 4.5,
    backgroundColor: colors.accent,
  },
  ingredientTextWrap: {
    flex: 1,
  },
  ingredientName: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
  },
  ingredientQuantity: {
    marginTop: 2,
    fontSize: 13,
    color: colors.muted,
  },
  stepRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 14,
  },
  stepNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.accentSoft,
  },
  stepNumberText: {
    color: colors.accentDark,
    fontWeight: "800",
  },
  stepText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 21,
    color: colors.text,
  },
});
