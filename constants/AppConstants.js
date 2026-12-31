export const TASK_CATEGORIES = [
  {
    id: "Shopping",
    label: "Shopping",
    icon: "cart-outline",
    color: "#2563EB",
    bg: "#DBEAFE",
  },
  {
    id: "Packing",
    label: "Packing",
    icon: "briefcase-outline",
    color: "#7C3AED",
    bg: "#EDE9FE",
  },
  {
    id: "Memo",
    label: "Memo",
    icon: "document-text-outline",
    color: "#059669",
    bg: "#D1FAE5",
  },
];

export const getCategoryMeta = (categoryId) =>
  TASK_CATEGORIES.find((cat) => cat.id === categoryId) || TASK_CATEGORIES[0];

export const ITEM_CATEGORIES = [
  {
    id: "Dairy",
    label: "Dairy",
    icon: "water-outline",
    color: "#004AC6",
    bg: "#DBE1FF",
  },
  {
    id: "Produce",
    label: "Produce",
    icon: "leaf-outline",
    color: "#783200",
    bg: "#FFDBCA",
  },
  {
    id: "Pantry",
    label: "Pantry",
    icon: "cube-outline",
    color: "#0B1C30",
    bg: "#D3E4FE",
  },
  {
    id: "Frozen",
    label: "Frozen",
    icon: "snow-outline",
    color: "#0369A1",
    bg: "#E0F2FE",
  },
  {
    id: "Bakery",
    label: "Bakery",
    icon: "cafe-outline",
    color: "#38485D",
    bg: "#E2E6FA",
  },
  {
    id: "Household",
    label: "Household",
    icon: "home-outline",
    color: "#434655",
    bg: "#E0E3E5",
  },
];

export const getItemCategoryMeta = (categoryId) =>
  ITEM_CATEGORIES.find((cat) => cat.id === categoryId) || ITEM_CATEGORIES[0];

export const ITEM_UNIT_OPTIONS = [
  "pcs",
  "kg",
  "g",
  "L",
  "ml",
  "mtrs",
  "pack",
  "loaf",
  "box",
];

export const GROUP_EMOJI_OPTIONS = ["🏠", "🏕️", "🏢", "🛒", "🎉", "🍕"];

/**
 * Formats separate quantity and unit fields into a display string.
 */
export const formatQuantityUnit = (quantity = "", unit = "") => {
  const q = String(quantity || "").trim();
  const u = String(unit || "").trim();
  if (q && u) return `${q} ${u}`;
  return q || u;
};
