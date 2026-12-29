const DEFAULT_AVATAR = require("../assets/images/user.png");
const SONU_AVATAR = require("../assets/images/avatars/member-sonu.jpg");
const PRIYA_AVATAR = require("../assets/images/avatars/member-priya.jpg");
const RIYA_AVATAR = require("../assets/images/avatars/member-riya.jpg");
const ARJUN_AVATAR = require("../assets/images/avatars/member-arjun.jpg");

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

export const QUANTITY_TYPE_PRESETS = [
  "1 pc",
  "12pk",
  "1 loaf",
  "Per lb",
  "1 kg",
  "1 L",
  "32oz",
  "1 pack",
];

export const INITIAL_CATALOG_ITEMS = [
  {
    id: "cat-item-1",
    name: "Organic Large Eggs",
    category: "Dairy",
    quantityType: "12pk",
  },
  {
    id: "cat-item-2",
    name: "Whole Wheat Bread",
    category: "Bakery",
    quantityType: "1 loaf",
  },
  {
    id: "cat-item-3",
    name: "Honeycrisp Apples",
    category: "Produce",
    quantityType: "Per lb",
  },
  {
    id: "cat-item-4",
    name: "Greek Yogurt",
    category: "Dairy",
    quantityType: "32oz",
  },
  {
    id: "cat-item-5",
    name: "Extra Virgin Olive Oil",
    category: "Pantry",
    quantityType: "1 L",
  },
  {
    id: "cat-item-6",
    name: "Frozen Mixed Berries",
    category: "Frozen",
    quantityType: "1 pack",
  },
];

export const INITIAL_GROUPS = [
  {
    id: "personal",
    emoji: "📝",
    name: "Personal",
    isDefault: true,
    isAdmin: true,
    lastActive: "Active just now",
    avatars: [SONU_AVATAR],
    extraCount: 0,
    memberCount: 1,
    members: [
      { id: "m-sonu", name: "Sonu", isAdmin: true, avatar: SONU_AVATAR },
    ],
    masterItemsCount: 12,
    masterPreviewEmojis: ["🥛", "🪥", "🔑"],
    shoppingLists: [
      {
        id: "personal-weekend-errands",
        title: "Weekend Errands & Bills",
        itemCount: 4,
        status: "Active",
        createdBy: "Sonu",
        creatorAvatar: SONU_AVATAR,
      },
    ],
  },
  {
    id: "home-groceries",
    emoji: "🏠",
    name: "Home Groceries",
    isAdmin: true,
    lastActive: "Active 2h ago",
    avatars: [
      require("../assets/images/avatars/avatar-1.jpg"),
      require("../assets/images/avatars/avatar-2.jpg"),
      require("../assets/images/avatars/avatar-3.jpg"),
    ],
    extraCount: 1,
    memberCount: 4,
    members: [
      { id: "m-sonu", name: "Sonu", isAdmin: true, avatar: SONU_AVATAR },
      { id: "m-priya", name: "Priya", isAdmin: false, avatar: PRIYA_AVATAR },
      { id: "m-riya", name: "Riya", isAdmin: false, avatar: RIYA_AVATAR },
      { id: "m-arjun", name: "Arjun", isAdmin: false, avatar: ARJUN_AVATAR },
    ],
    masterItemsCount: 120,
    masterPreviewEmojis: ["🥛", "🍎", "🥚"],
    shoppingLists: [
      {
        id: "weekly-shop-july-28",
        title: "Weekly Shop — July 28",
        itemCount: 14,
        status: "Active",
        createdBy: "Sonu",
        creatorAvatar: SONU_AVATAR,
      },
    ],
  },
  {
    id: "camping-trip",
    emoji: "🏕️",
    name: "Camping Trip",
    isAdmin: true,
    lastActive: "Active 1d ago",
    avatars: [
      require("../assets/images/avatars/avatar-4.jpg"),
      require("../assets/images/avatars/avatar-5.jpg"),
    ],
    extraCount: 4,
    memberCount: 6,
    members: [
      { id: "m-sonu", name: "Sonu", isAdmin: true, avatar: SONU_AVATAR },
      { id: "m-priya", name: "Priya", isAdmin: false, avatar: PRIYA_AVATAR },
      { id: "m-riya", name: "Riya", isAdmin: false, avatar: RIYA_AVATAR },
      { id: "m-arjun", name: "Arjun", isAdmin: false, avatar: ARJUN_AVATAR },
      {
        id: "m-neha",
        name: "Neha",
        isAdmin: false,
        avatar: require("../assets/images/avatars/avatar-4.jpg"),
      },
      {
        id: "m-kabir",
        name: "Kabir",
        isAdmin: false,
        avatar: require("../assets/images/avatars/avatar-5.jpg"),
      },
    ],
    masterItemsCount: 48,
    masterPreviewEmojis: ["⛺", "🔦", "🥤"],
    shoppingLists: [
      {
        id: "trail-snacks-gear",
        title: "Trail Snacks & Gear",
        itemCount: 18,
        status: "Active",
        createdBy: "Sonu",
        creatorAvatar: SONU_AVATAR,
      },
    ],
  },
  {
    id: "office-pantry",
    emoji: "🏢",
    name: "Office Pantry",
    isAdmin: false,
    lastActive: "Active 5h ago",
    avatars: [
      require("../assets/images/avatars/avatar-6.jpg"),
      require("../assets/images/avatars/avatar-7.jpg"),
    ],
    extraCount: 0,
    memberCount: 2,
    members: [
      {
        id: "m-ananya",
        name: "Ananya",
        isAdmin: true,
        avatar: require("../assets/images/avatars/avatar-7.jpg"),
      },
      { id: "m-sonu", name: "Sonu", isAdmin: false, avatar: SONU_AVATAR },
    ],
    masterItemsCount: 35,
    masterPreviewEmojis: ["☕", "🍪", "🫖"],
    shoppingLists: [
      {
        id: "pantry-restock",
        title: "Monday Pantry Restock",
        itemCount: 9,
        status: "Active",
        createdBy: "Ananya",
        creatorAvatar: require("../assets/images/avatars/avatar-7.jpg"),
      },
    ],
  },
];

export const INITIAL_TASKS = [
  {
    id: "weekly-shop-july-28",
    title: "Weekly Shop — July 28",
    category: "Shopping",
    groupId: "home-groceries",
    status: "Active",
    createdBy: "Sonu",
    creatorAvatar: SONU_AVATAR,
    updatedAt: "2h ago",
    items: [
      { id: "i-1", name: "Organic Milk", quantity: "2 L", completed: true },
      { id: "i-2", name: "Whole Wheat Bread", quantity: "1 loaf", completed: true },
      { id: "i-3", name: "Farm Eggs", quantity: "12 pcs", completed: false },
      { id: "i-4", name: "Honeycrisp Apples", quantity: "1 kg", completed: false },
      { id: "i-5", name: "Greek Yogurt", quantity: "2 cups", completed: false },
    ],
  },
  {
    id: "trail-snacks-gear",
    title: "Trail Snacks & Gear",
    category: "Packing",
    groupId: "camping-trip",
    status: "Active",
    createdBy: "Sonu",
    creatorAvatar: SONU_AVATAR,
    updatedAt: "1d ago",
    items: [
      { id: "i-6", name: "Headlamp + Extra Batteries", quantity: "2 pcs", completed: true },
      { id: "i-7", name: "2-Person Tent & Stakes", quantity: "1 set", completed: true },
      { id: "i-8", name: "Electrolyte Hydration Packs", quantity: "6 sachets", completed: false },
      { id: "i-9", name: "First Aid Kit", quantity: "1 kit", completed: false },
      { id: "i-10", name: "Thermal Sleeping Bag", quantity: "2 pcs", completed: false },
    ],
  },
  {
    id: "personal-weekend-errands",
    title: "Weekend Errands & Bills",
    category: "Memo",
    groupId: "personal",
    status: "Active",
    createdBy: "Sonu",
    creatorAvatar: SONU_AVATAR,
    updatedAt: "Just now",
    items: [
      { id: "i-11", name: "Pay internet & electricity bill", quantity: "", completed: true },
      { id: "i-12", name: "Pick up dry cleaning before 6 PM", quantity: "", completed: false },
      { id: "i-13", name: "Drop off library books", quantity: "2 books", completed: false },
    ],
  },
  {
    id: "pantry-restock",
    title: "Monday Pantry Restock",
    category: "Shopping",
    groupId: "office-pantry",
    status: "Active",
    createdBy: "Ananya",
    creatorAvatar: require("../assets/images/avatars/avatar-7.jpg"),
    updatedAt: "5h ago",
    items: [
      { id: "i-14", name: "Filter Coffee Beans", quantity: "1 kg", completed: false },
      { id: "i-15", name: "Oat Milk Cartons", quantity: "4 packs", completed: true },
      { id: "i-16", name: "Digestive Biscuits", quantity: "6 packs", completed: false },
    ],
  },
  {
    id: "personal-gym-bag",
    title: "Morning Gym & Swim Bag",
    category: "Packing",
    groupId: "personal",
    status: "Active",
    createdBy: "Sonu",
    creatorAvatar: SONU_AVATAR,
    updatedAt: "3h ago",
    items: [
      { id: "i-17", name: "Microfiber Towel", quantity: "1 pc", completed: true },
      { id: "i-18", name: "Swim Goggles", quantity: "1 pc", completed: false },
      { id: "i-19", name: "Protein Shaker", quantity: "1 pc", completed: false },
    ],
  },
];

export const GROUP_EMOJI_OPTIONS = ["🏠", "🏕️", "🏢", "🛒", "🎉", "🍕"];

export const getGroupDetails = (id, fallback = {}) => {
  const match = INITIAL_GROUPS.find((group) => group.id === id);
  if (match) {
    return match;
  }

  return {
    id: String(id || "group"),
    emoji: fallback.emoji || "🛒",
    name: fallback.name || "Group",
    members: [{ id: "m-sonu", name: "Sonu", isAdmin: true, avatar: DEFAULT_AVATAR }],
    masterItemsCount: 0,
    masterPreviewEmojis: ["🥛", "🍎", "🥚"],
    shoppingLists: [],
  };
};
