import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, type ShoppingItem } from "../../../common";

type ShoppingItemRowProps = {
  item: ShoppingItem;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  purchased?: boolean;
};

export function ShoppingItemRow({ item, onToggle, onRemove, purchased = false }: ShoppingItemRowProps) {
  return (
    <View style={[styles.row, purchased && styles.rowPurchased]}>
      <Pressable style={styles.checkbox} onPress={() => onToggle(item.id)}>
        <View style={[styles.checkboxInner, item.checked && styles.checkboxInnerChecked]}>
          {item.checked ? <Text style={styles.checkboxCheck}>✓</Text> : null}
        </View>
      </Pressable>

      <View style={styles.textWrap}>
        <Text style={[styles.name, item.checked && styles.nameChecked]}>{item.name}</Text>
        {item.quantity ? <Text style={styles.quantity}>{item.quantity}</Text> : null}
      </View>

      <Pressable onPress={() => onRemove(item.id)} style={styles.deleteButton}>
        <Text style={styles.deleteText}>Usuń</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    backgroundColor: colors.surface,
    borderRadius: 22,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  rowPurchased: {
    opacity: 0.72,
  },
  checkbox: {
    padding: 2,
  },
  checkboxInner: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.surface,
  },
  checkboxInnerChecked: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  checkboxCheck: {
    color: colors.surface,
    fontSize: 14,
    fontWeight: "800",
  },
  textWrap: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
  },
  nameChecked: {
    textDecorationLine: "line-through",
    color: colors.muted,
  },
  quantity: {
    fontSize: 13,
    color: colors.muted,
  },
  deleteButton: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: "#F7F0F0",
  },
  deleteText: {
    color: colors.danger,
    fontWeight: "800",
    fontSize: 12,
  },
});
