import { useCallback, useEffect, useMemo, useState } from "react";
import type { Recipe, RecipeType } from "../types/domain";

const ITEMS_PER_PAGE = 6;

export function useRecipesWithPagination(allRecipes: Recipe[]) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<RecipeType | "Wszystkie">("Wszystkie");
  const [maxPrepTime, setMaxPrepTime] = useState<number | "Wszystkie">("Wszystkie");
  const [displayedCount, setDisplayedCount] = useState(ITEMS_PER_PAGE);
  const [isLoading, setIsLoading] = useState(false);

  // Filter all recipes based on criteria
  const filteredRecipes = useMemo(() => {
    return allRecipes.filter((recipe) => {
      const matchesQuery = recipe.name.toLowerCase().includes(searchQuery.trim().toLowerCase());
      const matchesType = selectedType === "Wszystkie" || recipe.type === selectedType;
      const matchesTime = maxPrepTime === "Wszystkie" || recipe.prepTime <= maxPrepTime;

      return matchesQuery && matchesType && matchesTime;
    });
  }, [allRecipes, maxPrepTime, searchQuery, selectedType]);

  // Get paginated recipes
  const paginatedRecipes = useMemo(() => {
    return filteredRecipes.slice(0, displayedCount);
  }, [displayedCount, filteredRecipes]);

  const canLoadMore = displayedCount < filteredRecipes.length;

  const loadMore = useCallback(() => {
    if (canLoadMore && !isLoading) {
      setIsLoading(true);
      // Simulate API delay
      setTimeout(() => {
        setDisplayedCount((prev) => Math.min(prev + ITEMS_PER_PAGE, filteredRecipes.length));
        setIsLoading(false);
      }, 300);
    }
  }, [canLoadMore, filteredRecipes.length, isLoading]);

  // Reset pagination when filters change
  useEffect(() => {
    setDisplayedCount(ITEMS_PER_PAGE);
  }, [searchQuery, selectedType, maxPrepTime]);

  return {
    searchQuery,
    setSearchQuery,
    selectedType,
    setSelectedType,
    maxPrepTime,
    setMaxPrepTime,
    paginatedRecipes,
    filteredRecipes,
    canLoadMore,
    loadMore,
    isLoading,
    totalCount: filteredRecipes.length,
  };
}
