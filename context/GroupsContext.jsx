import { INITIAL_GROUPS } from "@/constants/mockGroups";
import { useAuth } from "@/context/AuthContext";
import { usePersistedState } from "@/hooks/usePersistedState";
import { createContext, useContext } from "react";

const DEFAULT_AVATAR = require("../assets/images/user.png");

const GroupsContext = createContext(null);

export const GroupsProvider = ({ children }) => {
  const { user } = useAuth();
  const [groups, setGroups, isHydrated] = usePersistedState(
    "@colab/groups",
    INITIAL_GROUPS
  );

  const createGroup = ({ name, emoji }) => {
    const trimmed = name.trim();
    if (!trimmed) return null;
    const ownerAvatar = user?.avatar || DEFAULT_AVATAR;
    const newGroup = {
      id: `group-${Date.now()}`,
      emoji: emoji || "🛒",
      name: trimmed,
      isAdmin: true,
      lastActive: "Active just now",
      avatars: [ownerAvatar],
      extraCount: 0,
      memberCount: 1,
      members: [
        {
          id: user?.id || "m-sonu",
          name: user?.name || "Sonu",
          isAdmin: true,
          avatar: ownerAvatar,
        },
      ],
      shoppingLists: [],
    };
    setGroups((prev) => [newGroup, ...prev]);
    return newGroup;
  };

  const leaveGroup = (groupId) => {
    const target = groups.find((grp) => grp.id === groupId);
    if (!target || target.isAdmin || target.isDefault) {
      return false;
    }
    setGroups((prev) => prev.filter((grp) => grp.id !== groupId));
    return true;
  };

  const deleteGroup = (groupId) => {
    const target = groups.find((grp) => grp.id === groupId);
    if (!target || !target.isAdmin || target.isDefault) {
      return false;
    }
    setGroups((prev) => prev.filter((grp) => grp.id !== groupId));
    return true;
  };

  return (
    <GroupsContext.Provider
      value={{
        groups,
        isHydrated,
        createGroup,
        leaveGroup,
        deleteGroup,
      }}
    >
      {children}
    </GroupsContext.Provider>
  );
};

export const useGroups = () => {
  const ctx = useContext(GroupsContext);
  if (!ctx) {
    throw new Error("useGroups must be used within a GroupsProvider");
  }
  return ctx;
};
