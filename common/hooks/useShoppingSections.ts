import { useMemo } from "react";
import type { ShoppingItem } from "../types/domain";

export function useShoppingSections(items: ShoppingItem[]) {
  return useMemo(() => {
    const pending = items.filter((item) => !item.checked);
    const purchased = items.filter((item) => item.checked);

    return { pending, purchased };
  }, [items]);
}
