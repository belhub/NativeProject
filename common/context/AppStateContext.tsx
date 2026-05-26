import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Ingredient, ProfileErrors, ShoppingItem } from "../types/domain";
import { createId } from "../utils/id";
import { isValidEmail } from "../utils/validation";

type AppStateContextValue = {
  shoppingItems: ShoppingItem[];
  addIngredientsToShoppingList: (ingredients: Ingredient[]) => void;
  addShoppingItem: (name: string, quantity?: string) => void;
  toggleShoppingItem: (itemId: string) => void;
  removeShoppingItem: (itemId: string) => void;
  profileName: string;
  profileEmail: string;
  profileErrors: ProfileErrors;
  profileSaved: boolean;
  setProfileName: (name: string) => void;
  setProfileEmail: (email: string) => void;
  saveProfile: () => void;
};

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [shoppingItems, setShoppingItems] = useState<ShoppingItem[]>([]);
  const [profileName, setProfileNameState] = useState("Anna Nowak");
  const [profileEmail, setProfileEmailState] = useState("anna@minirecipe.app");
  const [profileErrors, setProfileErrors] = useState<ProfileErrors>({});
  const [profileSaved, setProfileSaved] = useState(false);

  const addIngredientsToShoppingList = (ingredients: Ingredient[]) => {
    setShoppingItems((current) => [
      ...current,
      ...ingredients.map((ingredient) => ({
        id: createId(ingredient.name),
        name: ingredient.name,
        quantity: ingredient.quantity,
        checked: false,
      })),
    ]);
  };

  const addShoppingItem = (name: string, quantity?: string) => {
    const normalizedName = name.trim();

    if (!normalizedName) {
      return;
    }

    setShoppingItems((current) => [
      {
        id: createId(normalizedName),
        name: normalizedName,
        quantity: quantity?.trim() || undefined,
        checked: false,
      },
      ...current,
    ]);
  };

  const toggleShoppingItem = (itemId: string) => {
    setShoppingItems((current) => current.map((item) => (item.id === itemId ? { ...item, checked: !item.checked } : item)));
  };

  const removeShoppingItem = (itemId: string) => {
    setShoppingItems((current) => current.filter((item) => item.id !== itemId));
  };

  const setProfileName = (name: string) => {
    setProfileSaved(false);
    setProfileNameState(name);
  };

  const setProfileEmail = (email: string) => {
    setProfileSaved(false);
    setProfileEmailState(email);
  };

  const saveProfile = () => {
    const nextErrors: ProfileErrors = {};

    if (profileName.trim().length < 2) {
      nextErrors.name = "Podaj imię i nazwisko.";
    }

    if (!isValidEmail(profileEmail)) {
      nextErrors.email = "Podaj poprawny adres email.";
    }

    setProfileErrors(nextErrors);
    setProfileSaved(Object.keys(nextErrors).length === 0);
  };

  const value = useMemo<AppStateContextValue>(
    () => ({
      shoppingItems,
      addIngredientsToShoppingList,
      addShoppingItem,
      toggleShoppingItem,
      removeShoppingItem,
      profileName,
      profileEmail,
      profileErrors,
      profileSaved,
      setProfileName,
      setProfileEmail,
      saveProfile,
    }),
    [profileEmail, profileErrors, profileName, profileSaved, shoppingItems],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);

  if (!context) {
    throw new Error("useAppState must be used inside AppStateProvider");
  }

  return context;
}
