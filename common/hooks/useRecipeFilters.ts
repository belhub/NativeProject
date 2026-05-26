import { useMemo, useState } from "react";
import type { Recipe, RecipeType } from "../types/domain";

export type SelectedRecipeType = RecipeType | "Wszystkie";

export function useRecipeFilters(recipes: Recipe[]) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<SelectedRecipeType>("Wszystkie");
  const [maxPrepTime, setMaxPrepTime] = useState<number | "Wszystkie">("Wszystkie");

  const filteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      const matchesQuery = recipe.name.toLowerCase().includes(searchQuery.trim().toLowerCase());
      const matchesType = selectedType === "Wszystkie" || recipe.type === selectedType;
      const matchesTime = maxPrepTime === "Wszystkie" || recipe.prepTime <= maxPrepTime;

      return matchesQuery && matchesType && matchesTime;
    });
  }, [maxPrepTime, recipes, searchQuery, selectedType]);

  return {
    searchQuery,
    setSearchQuery,
    selectedType,
    setSelectedType,
    maxPrepTime,
    setMaxPrepTime,
    filteredRecipes,
  };
}
