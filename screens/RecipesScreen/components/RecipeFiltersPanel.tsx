import { Pressable, StyleSheet, Text, View } from "react-native";
import { AppInput, TypeChip, colors } from "../../../common";
import type { RecipeType } from "../../../common";

type SelectedType = RecipeType | "Wszystkie";

type RecipeFiltersPanelProps = {
  searchQuery: string;
  onChangeSearch: (value: string) => void;
  selectedType: SelectedType;
  onChangeType: (type: SelectedType) => void;
  maxPrepTime: number | "Wszystkie";
  onChangeMaxPrepTime: (value: number | "Wszystkie") => void;
  prepTimeOptions: number[];
  recipeTypes: RecipeType[];
  showTimeOptions: boolean;
  onToggleTimeOptions: () => void;
};

export function RecipeFiltersPanel({
  searchQuery,
  onChangeSearch,
  selectedType,
  onChangeType,
  maxPrepTime,
  onChangeMaxPrepTime,
  prepTimeOptions,
  recipeTypes,
  showTimeOptions,
  onToggleTimeOptions,
}: RecipeFiltersPanelProps) {
  return (
    <View style={styles.filterBlock}>
      <Text style={styles.sectionHeading}>Znajdź przepis</Text>
      <AppInput value={searchQuery} onChangeText={onChangeSearch} placeholder="Wpisz nazwę dania..." />

      <View style={styles.filterGroup}>
        <Text style={styles.filterLabel}>Czas przygotowania</Text>
        <Pressable style={styles.dropdownField} onPress={onToggleTimeOptions}>
          <Text style={styles.dropdownFieldText}>{maxPrepTime === "Wszystkie" ? "Dowolny czas" : `Do ${maxPrepTime} min`}</Text>
          <Text style={styles.dropdownChevron}>{showTimeOptions ? "▴" : "▾"}</Text>
        </Pressable>

        {showTimeOptions ? (
          <View style={styles.dropdownPanel}>
            <Pressable
              style={styles.dropdownOption}
              onPress={() => {
                onChangeMaxPrepTime("Wszystkie");
              }}
            >
              <Text style={styles.dropdownOptionText}>Dowolny czas</Text>
            </Pressable>
            {prepTimeOptions.map((option) => (
              <Pressable
                key={option}
                style={styles.dropdownOption}
                onPress={() => {
                  onChangeMaxPrepTime(option);
                }}
              >
                <Text style={styles.dropdownOptionText}>Do {option} min</Text>
              </Pressable>
            ))}
          </View>
        ) : null}
      </View>

      <View style={styles.filterGroup}>
        <Text style={styles.filterLabel}>Typ dania</Text>
        <View style={styles.chipRow}>
          {["Wszystkie", ...recipeTypes].map((type) => (
            <TypeChip key={type} label={type} active={selectedType === type} onPress={() => onChangeType(type as SelectedType)} />
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  filterBlock: {
    width: "100%",
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 14,
  },
  sectionHeading: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 2,
  },
  filterGroup: {
    gap: 10,
  },
  filterLabel: {
    fontSize: 13,
    color: colors.muted,
    fontWeight: "700",
  },
  dropdownField: {
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: "#F7F8F4",
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  dropdownFieldText: {
    fontSize: 15,
    color: colors.text,
    fontWeight: "600",
  },
  dropdownChevron: {
    color: colors.muted,
    fontSize: 14,
  },
  dropdownPanel: {
    width: "100%",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden",
    backgroundColor: colors.surface,
  },
  dropdownOption: {
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  dropdownOptionText: {
    fontSize: 14,
    color: colors.text,
    fontWeight: "600",
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
});
