import {
  INITIAL_CATALOG_ITEMS,
  INITIAL_GROUPS,
  INITIAL_TASKS,
  INITIAL_TEMPLATES,
} from "@/constants/mockGroups";
import { createContext, useContext, useState } from "react";

const DEFAULT_AVATAR = require("../assets/images/user.png");
const SONU_AVATAR = require("../assets/images/avatars/member-sonu.jpg");

const TasksContext = createContext(null);

export const TasksProvider = ({ children }) => {
  const [groups, setGroups] = useState(INITIAL_GROUPS);
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [catalogItems, setCatalogItems] = useState(INITIAL_CATALOG_ITEMS);
  const [templates, setTemplates] = useState(INITIAL_TEMPLATES);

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
    setTasks((prev) => prev.filter((task) => task.groupId !== groupId));
    return true;
  };

  const deleteGroup = (groupId) => {
    const target = groups.find((grp) => grp.id === groupId);
    if (!target || !target.isAdmin || target.isDefault) {
      return false;
    }
    setGroups((prev) => prev.filter((grp) => grp.id !== groupId));
    setTasks((prev) => prev.filter((task) => task.groupId !== groupId));
    setTemplates((prev) => prev.filter((tpl) => tpl.groupId !== groupId));
    return true;
  };

  const createTask = ({
    title,
    category = "Shopping",
    groupId = "personal",
    allowMemberAdd = true,
    allowMemberDelete = true,
    items = [],
  }) => {
    const newTask = {
      id: `task-${Date.now()}`,
      title,
      category,
      groupId,
      status: "Active",
      allowMemberAdd,
      allowMemberDelete,
      createdBy: "Sonu",
      creatorAvatar: SONU_AVATAR,
      updatedAt: "Just now",
      items: items.map((item, idx) => ({
        id: `item-${Date.now()}-${idx}`,
        name: item.name,
        quantity: item.quantity || "",
        unit: item.unit || "",
        completed: false,
        assignedTo: item.assignedTo || null,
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

  const addTaskItem = (
    taskId,
    { name, quantity = "", unit = "", assignedTo = null }
  ) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task;
        const targetGroup = groups.find((grp) => grp.id === task.groupId);
        const canAdd = targetGroup?.isAdmin || task.allowMemberAdd !== false;
        if (!canAdd) return task;
        return {
          ...task,
          updatedAt: "Just now",
          items: [
            ...task.items,
            {
              id: `item-${Date.now()}`,
              name: trimmed,
              quantity: String(quantity).trim(),
              unit: String(unit).trim(),
              completed: false,
              assignedTo,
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
        const targetGroup = groups.find((grp) => grp.id === task.groupId);
        const canDelete =
          targetGroup?.isAdmin || task.allowMemberDelete !== false;
        if (!canDelete) return task;
        return {
          ...task,
          updatedAt: "Just now",
          items: task.items.filter((item) => item.id !== itemId),
        };
      })
    );
  };

  const updateTaskItem = (
    taskId,
    itemId,
    { name, quantity, unit, assignedTo }
  ) => {
    const trimmed = name?.trim();
    if (!trimmed) return;
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task;
        const targetGroup = groups.find((grp) => grp.id === task.groupId);
        const isGroupAdmin = targetGroup?.isAdmin ?? true;
        if (!isGroupAdmin) return task;
        return {
          ...task,
          updatedAt: "Just now",
          items: task.items.map((item) =>
            item.id === itemId
              ? {
                  ...item,
                  name: trimmed,
                  quantity:
                    typeof quantity === "string"
                      ? quantity.trim()
                      : item.quantity,
                  unit:
                    typeof unit === "string"
                      ? unit.trim()
                      : item.unit || "",
                  assignedTo:
                    assignedTo !== undefined ? assignedTo : item.assignedTo,
                }
              : item
          ),
        };
      })
    );
  };

  const updateTaskPermissions = (
    taskId,
    { allowMemberAdd, allowMemberDelete }
  ) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task;
        const targetGroup = groups.find((grp) => grp.id === task.groupId);
        const isGroupAdmin = targetGroup?.isAdmin ?? true;
        if (!isGroupAdmin) return task;
        return {
          ...task,
          allowMemberAdd:
            typeof allowMemberAdd === "boolean"
              ? allowMemberAdd
              : task.allowMemberAdd,
          allowMemberDelete:
            typeof allowMemberDelete === "boolean"
              ? allowMemberDelete
              : task.allowMemberDelete,
        };
      })
    );
  };

  const toggleTaskStatus = (taskId) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task;
        const targetGroup = groups.find((grp) => grp.id === task.groupId);
        const isGroupAdmin = targetGroup?.isAdmin ?? true;
        if (!isGroupAdmin) return task;
        return {
          ...task,
          updatedAt: "Just now",
          status: task.status === "Active" ? "Completed" : "Active",
        };
      })
    );
  };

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

  const createTemplate = ({
    groupId,
    title,
    category = "Shopping",
    items = [],
  }) => {
    const trimmed = title.trim();
    if (!trimmed) return null;
    const newTemplate = {
      id: `tpl-${Date.now()}`,
      groupId,
      title: trimmed,
      category,
      items: items.map((item, idx) => ({
        id: `ti-${Date.now()}-${idx}`,
        name: item.name,
        quantity: item.quantity || "",
        unit: item.unit || "",
      })),
    };
    setTemplates((prev) => [newTemplate, ...prev]);
    return newTemplate;
  };

  const updateTemplate = (templateId, { title, category, items }) => {
    const trimmed = title.trim();
    if (!trimmed) return;
    setTemplates((prev) =>
      prev.map((tpl) =>
        tpl.id === templateId
          ? {
              ...tpl,
              title: trimmed,
              category: category || tpl.category,
              items: Array.isArray(items) ? items : tpl.items,
            }
          : tpl
      )
    );
  };

  const deleteTemplate = (templateId) => {
    setTemplates((prev) => prev.filter((tpl) => tpl.id !== templateId));
  };

  return (
    <TasksContext.Provider
      value={{
        groups,
        tasks,
        catalogItems,
        templates,
        createGroup,
        leaveGroup,
        deleteGroup,
        createTask,
        toggleTaskItem,
        addTaskItem,
        updateTaskItem,
        removeTaskItem,
        updateTaskPermissions,
        toggleTaskStatus,
        addCatalogItem,
        updateCatalogItem,
        deleteCatalogItem,
        createTemplate,
        updateTemplate,
        deleteTemplate,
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
