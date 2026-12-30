import {
  INITIAL_CATALOG_ITEMS,
  INITIAL_GROUPS,
  INITIAL_TASKS,
} from "@/constants/mockGroups";
import { createContext, useContext, useState } from "react";

const DEFAULT_AVATAR = require("../assets/images/user.png");
const SONU_AVATAR = require("../assets/images/avatars/member-sonu.jpg");

const TasksContext = createContext(null);

export const TasksProvider = ({ children }) => {
  const [groups, setGroups] = useState(INITIAL_GROUPS);
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [catalogItems, setCatalogItems] = useState(INITIAL_CATALOG_ITEMS);

  const createGroup = ({ name, emoji }) => {
    const trimmed = name.trim();
    if (!trimmed) return null;
    const newGroup = {
      id: `group-${Date.now()}`,
      emoji: emoji || "🛒",
      name: trimmed,
      isAdmin: true,
      lastActive: "Active just now",
      avatars: [SONU_AVATAR || DEFAULT_AVATAR],
      extraCount: 0,
      memberCount: 1,
      members: [
        {
          id: "m-sonu",
          name: "Sonu",
          isAdmin: true,
          avatar: SONU_AVATAR || DEFAULT_AVATAR,
        },
      ],
      masterItemsCount: 0,
      masterPreviewEmojis: ["🥛", "🍎", "🥚"],
      shoppingLists: [],
    };
    setGroups((prev) => [newGroup, ...prev]);
    return newGroup;
  };

  const createTask = ({ title, category = "Shopping", groupId = "personal", items = [] }) => {
    const newTask = {
      id: `task-${Date.now()}`,
      title,
      category,
      groupId,
      status: "Active",
      createdBy: "Sonu",
      creatorAvatar: SONU_AVATAR,
      updatedAt: "Just now",
      items: items.map((item, idx) => ({
        id: `item-${Date.now()}-${idx}`,
        name: item.name,
        quantity: item.quantity || "",
        completed: false,
      })),
    };
    setTasks((prev) => [newTask, ...prev]);
    return newTask;
  };

  const toggleTaskItem = (taskId, itemId) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task;
        return {
          ...task,
          updatedAt: "Just now",
          items: task.items.map((item) =>
            item.id === itemId ? { ...item, completed: !item.completed } : item
          ),
        };
      })
    );
  };

  const addTaskItem = (taskId, { name, quantity = "" }) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task;
        return {
          ...task,
          updatedAt: "Just now",
          items: [
            ...task.items,
            {
              id: `item-${Date.now()}`,
              name: trimmed,
              quantity: quantity.trim(),
              completed: false,
            },
          ],
        };
      })
    );
  };

  const removeTaskItem = (taskId, itemId) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task;
        return {
          ...task,
          updatedAt: "Just now",
          items: task.items.filter((item) => item.id !== itemId),
        };
      })
    );
  };

  const toggleTaskStatus = (taskId) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task;
        return {
          ...task,
          updatedAt: "Just now",
          status: task.status === "Active" ? "Completed" : "Active",
        };
      })
    );
  };

  const addCatalogItem = ({ name, category, quantityType }) => {
    const trimmedName = name.trim();
    if (!trimmedName) return null;
    const newItem = {
      id: `cat-item-${Date.now()}`,
      name: trimmedName,
      category: category || "Pantry",
      quantityType: quantityType?.trim() || "1 pc",
    };
    setCatalogItems((prev) => [newItem, ...prev]);
    return newItem;
  };

  const updateCatalogItem = (itemId, { name, category, quantityType }) => {
    const trimmedName = name.trim();
    if (!trimmedName) return;
    setCatalogItems((prev) =>
      prev.map((item) =>
        item.id === itemId
          ? {
              ...item,
              name: trimmedName,
              category: category || item.category,
              quantityType: quantityType?.trim() || "1 pc",
            }
          : item
      )
    );
  };

  const deleteCatalogItem = (itemId) => {
    setCatalogItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  return (
    <TasksContext.Provider
      value={{
        groups,
        tasks,
        catalogItems,
        createGroup,
        createTask,
        toggleTaskItem,
        addTaskItem,
        removeTaskItem,
        toggleTaskStatus,
        addCatalogItem,
        updateCatalogItem,
        deleteCatalogItem,
      }}
    >
      {children}
    </TasksContext.Provider>
  );
};

export const useTasks = () => {
  const ctx = useContext(TasksContext);
  if (!ctx) {
    throw new Error("useTasks must be used within a TasksProvider");
  }
  return ctx;
};
