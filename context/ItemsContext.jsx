import { INITIAL_CATALOG_ITEMS } from "@/constants/mockGroups";
import { usePersistedState } from "@/hooks/usePersistedState";
import { createContext, useContext } from "react";

const ItemsContext = createContext(null);

export const ItemsProvider = ({ children }) => {
  const [catalogItems, setCatalogItems, isHydrated] = usePersistedState(
    "@colab/items",
    INITIAL_CATALOG_ITEMS
  );

  const addCatalogItem = ({ name, category, unit }) => {
    const trimmedName = name.trim();
    if (!trimmedName) return null;
    const newItem = {
      id: `cat-item-${Date.now()}`,
      name: trimmedName,
      category: category || "Pantry",
      unit: unit || "pcs",
    };
    setCatalogItems((prev) => [newItem, ...prev]);
    return newItem;
  };

  const updateCatalogItem = (itemId, { name, category, unit }) => {
    const trimmedName = name.trim();
    if (!trimmedName) return;
    setCatalogItems((prev) =>
      prev.map((item) =>
        item.id === itemId
          ? {
              ...item,
              name: trimmedName,
              category: category || item.category,
              unit: unit || item.unit || "pcs",
            }
          : item
      )
    );
  };

  const deleteCatalogItem = (itemId) => {
    setCatalogItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  return (
    <ItemsContext.Provider
      value={{
        catalogItems,
        isHydrated,
        addCatalogItem,
        updateCatalogItem,
        deleteCatalogItem,
      }}
    >
      {children}
    </ItemsContext.Provider>
  );
};

export const useItems = () => {
  const ctx = useContext(ItemsContext);
  if (!ctx) {
    throw new Error("useItems must be used within an ItemsProvider");
  }
  return ctx;
};
