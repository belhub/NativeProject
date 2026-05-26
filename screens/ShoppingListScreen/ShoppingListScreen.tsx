import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { AppButton, AppInput, ScreenScrollView, useAppState, useShoppingSections, colors } from "../../common";
import { ShoppingItemRow } from "./components/ShoppingItemRow";
import { styles } from "./ShoppingListScreen.styles";

const units = ["szt.", "g", "ml", "opak.", "paczka", "litr"];

export function ShoppingListScreen() {
  const { shoppingItems, addShoppingItem, toggleShoppingItem, removeShoppingItem } = useAppState();
  const { pending, purchased } = useShoppingSections(shoppingItems);
  const [newItemName, setNewItemName] = useState("");
  const [newItemQuantity, setNewItemQuantity] = useState("");
  const [selectedUnit, setSelectedUnit] = useState("szt.");
  const [showUnitMenu, setShowUnitMenu] = useState(false);
  const [error, setError] = useState("");

  const handleAddItem = () => {
    setError("");

    if (!newItemName.trim()) {
      setError("Nazwa składnika jest wymagana.");
      return;
    }

    if (!newItemQuantity.trim()) {
      setError("Ilość jest wymagana.");
      return;
    }

    const quantity = `${newItemQuantity} ${selectedUnit}`;
    addShoppingItem(newItemName, quantity);
    setNewItemName("");
    setNewItemQuantity("");
    setSelectedUnit("szt.");
  };

  return (
    <ScreenScrollView>
      <View style={styles.sectionCard}>
        <Text style={styles.sectionHeading}>Dodaj pozycję</Text>
        <AppInput value={newItemName} onChangeText={setNewItemName} placeholder="Nazwa składnika" />

        <View style={styles.quantityRow}>
          <View style={styles.quantityInput}>
            <AppInput
              value={newItemQuantity}
              onChangeText={(text) => setNewItemQuantity(text.replace(/[^0-9.]/g, ""))}
              placeholder="Liczba"
              keyboardType="decimal-pad"
            />
          </View>

          <View style={styles.unitDropdown}>
            <Pressable style={styles.unitButton} onPress={() => setShowUnitMenu((prev) => !prev)}>
              <Text style={styles.unitButtonText}>{selectedUnit}</Text>
              <Text style={styles.dropdownChevron}>{showUnitMenu ? "▴" : "▾"}</Text>
            </Pressable>

            {showUnitMenu && (
              <View style={styles.unitMenu}>
                {units.map((unit) => (
                  <Pressable
                    key={unit}
                    style={styles.unitOption}
                    onPress={() => {
                      setSelectedUnit(unit);
                      setShowUnitMenu(false);
                    }}
                  >
                    <Text style={styles.unitOptionText}>{unit}</Text>
                  </Pressable>
                ))}
              </View>
            )}
          </View>
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <AppButton label="Dodaj pozycję" variant="secondary" onPress={handleAddItem} />
      </View>

      <View style={styles.listSection}>
        <Text style={styles.sectionHeading}>Lista zakupów</Text>
        {pending.length === 0 ? (
          <Text style={styles.helperText}>Brak aktywnych pozycji. Dodaj składniki z przepisu lub wpisz je ręcznie.</Text>
        ) : null}

        {pending.map((item) => (
          <ShoppingItemRow key={item.id} item={item} onToggle={toggleShoppingItem} onRemove={removeShoppingItem} />
        ))}
      </View>

      {purchased.length > 0 ? (
        <View style={styles.listSection}>
          <Text style={styles.sectionHeading}>Zakupione</Text>
          {purchased.map((item) => (
            <ShoppingItemRow key={item.id} item={item} onToggle={toggleShoppingItem} onRemove={removeShoppingItem} purchased />
          ))}
        </View>
      ) : null}
    </ScreenScrollView>
  );
}
