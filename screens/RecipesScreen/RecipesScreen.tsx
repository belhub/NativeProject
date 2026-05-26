import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Modal,
  PanResponder,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { colors, useAppState, useRecipesWithPagination } from "../../common";
import { prepTimeOptions, recipeTypes, recipesMock } from "../../mock";
import { RecipeCard } from "./components/RecipeCard";
import { RecipeDetails } from "./components/RecipeDetails";
import { RecipeFiltersPanel } from "./components/RecipeFiltersPanel";
import { styles } from "./RecipesScreen.styles";

type RecipesScreenProps = {
  onGoShopping: () => void;
};

export function RecipesScreen({ onGoShopping }: RecipesScreenProps) {
  const { addIngredientsToShoppingList } = useAppState();
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);
  const [showTimeOptions, setShowTimeOptions] = useState(false);

  const {
    searchQuery,
    setSearchQuery,
    selectedType,
    setSelectedType,
    maxPrepTime,
    setMaxPrepTime,
    paginatedRecipes,
    canLoadMore,
    loadMore,
    isLoading,
    totalCount,
  } = useRecipesWithPagination(recipesMock);

  const selectedRecipe = useMemo(() => recipesMock.find((recipe) => recipe.id === selectedRecipeId) ?? null, [selectedRecipeId]);

  const closeDetails = () => {
    setSelectedRecipeId(null);
  };

  const detailPanResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, gestureState) =>
          gestureState.dy > 8 && Math.abs(gestureState.dy) > Math.abs(gestureState.dx),
        onPanResponderRelease: (_, gestureState) => {
          if (gestureState.dy > 80) {
            closeDetails();
          }
        },
      }),
    [],
  );

  return (
    <>
      <FlatList
        style={localStyles.container}
        data={paginatedRecipes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <RecipeCard recipe={item} onPress={() => setSelectedRecipeId(item.id)} />}
        onEndReached={loadMore}
        onEndReachedThreshold={0.35}
        initialNumToRender={4}
        maxToRenderPerBatch={6}
        windowSize={5}
        scrollEventThrottle={16}
        ListHeaderComponent={
          <View style={localStyles.headerStack}>
            <RecipeFiltersPanel
              searchQuery={searchQuery}
              onChangeSearch={setSearchQuery}
              selectedType={selectedType}
              onChangeType={setSelectedType}
              maxPrepTime={maxPrepTime}
              onChangeMaxPrepTime={(value) => {
                setMaxPrepTime(value);
                setShowTimeOptions(false);
              }}
              prepTimeOptions={prepTimeOptions}
              recipeTypes={recipeTypes}
              showTimeOptions={showTimeOptions}
              onToggleTimeOptions={() => setShowTimeOptions((current) => !current)}
            />

            <View style={localStyles.headerRow}>
              <Text style={styles.sectionHeading}>Przepisy</Text>
              <Text style={styles.helperText}>
                {paginatedRecipes.length}/{totalCount}
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateTitle}>Brak wyników</Text>
            <Text style={styles.emptyStateText}>Zmień filtr czasu albo wpisz inną nazwę dania.</Text>
          </View>
        }
        ListFooterComponent={
          <View style={localStyles.footerWrap}>
            {isLoading ? (
              <View style={localStyles.loadingContainer}>
                <ActivityIndicator size="small" color={colors.accent} />
                <Text style={localStyles.loadingText}>Ładowanie kolejnych przepisów...</Text>
              </View>
            ) : null}
            {!canLoadMore && totalCount > 0 ? <Text style={localStyles.endText}>Wszystkie przepisy załadowane</Text> : null}
          </View>
        }
        contentContainerStyle={localStyles.listContent}
      />

      <Modal visible={selectedRecipe !== null} transparent animationType="slide" onRequestClose={closeDetails}>
        <View style={localStyles.modalOverlay}>
          <Pressable style={localStyles.modalBackdrop} onPress={closeDetails} />

          <View style={localStyles.sheet} {...detailPanResponder.panHandlers}>
            <View style={localStyles.sheetHandle} />
            <View style={localStyles.sheetHeader}>
              <Text style={localStyles.sheetTitle}>Szczegóły przepisu</Text>
              <Pressable style={styles.backChip} onPress={closeDetails}>
                <Text style={styles.backChipText}>Zamknij</Text>
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={localStyles.sheetContent}>
              {selectedRecipe ? (
                <RecipeDetails
                  recipe={selectedRecipe}
                  onAddIngredients={() => {
                    addIngredientsToShoppingList(selectedRecipe.ingredients);
                    Alert.alert("Dodano składniki", "Składniki zostały dodane do listy zakupów.");
                  }}
                />
              ) : null}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
}

const localStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerStack: {
    gap: 14,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 2,
  },
  listContent: {
    paddingHorizontal: 18,
    paddingBottom: 24,
    gap: 14,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(28, 35, 48, 0.32)",
  },
  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  sheet: {
    maxHeight: "92%",
    backgroundColor: colors.background,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 10,
  },
  sheetHandle: {
    alignSelf: "center",
    width: 44,
    height: 5,
    borderRadius: 999,
    backgroundColor: colors.border,
    marginBottom: 10,
  },
  sheetHeader: {
    paddingHorizontal: 18,
    paddingBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  sheetTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: colors.text,
    flex: 1,
  },
  sheetContent: {
    paddingHorizontal: 18,
    paddingBottom: 24,
    gap: 14,
  },
  footerWrap: {
    paddingTop: 12,
  },
  loadingContainer: {
    paddingVertical: 16,
    alignItems: "center",
    gap: 8,
  },
  loadingText: {
    fontSize: 12,
    color: colors.muted,
  },
  endText: {
    textAlign: "center",
    fontSize: 13,
    color: colors.muted,
    marginBottom: 8,
  },
});
