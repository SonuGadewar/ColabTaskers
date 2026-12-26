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
  },
];

export const GROUP_EMOJI_OPTIONS = ["🏠", "🏕️", "🏢", "🛒", "🎉", "🍕"];
