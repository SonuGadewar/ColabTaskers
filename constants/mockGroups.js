const DEFAULT_AVATAR = require("../assets/images/user.png");
const SONU_AVATAR = require("../assets/images/avatars/member-sonu.jpg");
const PRIYA_AVATAR = require("../assets/images/avatars/member-priya.jpg");
const RIYA_AVATAR = require("../assets/images/avatars/member-riya.jpg");
const ARJUN_AVATAR = require("../assets/images/avatars/member-arjun.jpg");

export const INITIAL_GROUPS = [
  {
    id: "home-groceries",
    emoji: "🏠",
    name: "Home Groceries",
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
    lastActive: "Active 5h ago",
    avatars: [
      require("../assets/images/avatars/avatar-6.jpg"),
      require("../assets/images/avatars/avatar-7.jpg"),
    ],
    extraCount: 0,
    memberCount: 2,
    members: [
      { id: "m-sonu", name: "Sonu", isAdmin: true, avatar: SONU_AVATAR },
      {
        id: "m-ananya",
        name: "Ananya",
        isAdmin: false,
        avatar: require("../assets/images/avatars/avatar-7.jpg"),
      },
    ],
    masterItemsCount: 35,
    masterPreviewEmojis: ["☕", "🍪", "🫖"],
    shoppingLists: [
      {
        id: "pantry-restock",
        title: "Monday Pantry Restock",
        itemCount: 9,
        status: "Active",
        createdBy: "Sonu",
        creatorAvatar: SONU_AVATAR,
      },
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
