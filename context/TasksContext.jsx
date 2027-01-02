import { INITIAL_TASKS } from "@/constants/mockGroups";
import { useAuth } from "@/context/AuthContext";
import { useGroups } from "@/context/GroupsContext";
import { usePersistedState } from "@/hooks/usePersistedState";
import { createContext, useContext, useEffect } from "react";

const TasksContext = createContext(null);

export const TasksProvider = ({ children }) => {
  const { user } = useAuth();
  const { groups, isHydrated: isGroupsHydrated } = useGroups();
  const [tasks, setTasks, isHydrated] = usePersistedState(
    "@colab/tasks",
    INITIAL_TASKS
  );

  // Prune tasks when a group is left or deleted (only after both hydrate).
  useEffect(() => {
    if (!isGroupsHydrated || !isHydrated) return;
    const activeGroupIds = new Set(groups.map((grp) => grp.id));
    setTasks((prev) => {
      const next = prev.filter((task) => activeGroupIds.has(task.groupId));
      return next.length === prev.length ? prev : next;
    });
  }, [groups, isGroupsHydrated, isHydrated, setTasks]);

  const isUserGroupAdmin = (groupId) => {
    const targetGroup = groups.find((grp) => grp.id === groupId);
    return targetGroup?.isAdmin ?? true;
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
      createdBy: user?.name || "Sonu",
      creatorAvatar: user?.avatar,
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
        const canAdd =
          isUserGroupAdmin(task.groupId) || task.allowMemberAdd !== false;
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
        const canDelete =
          isUserGroupAdmin(task.groupId) || task.allowMemberDelete !== false;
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
        if (!isUserGroupAdmin(task.groupId)) return task;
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
        if (!isUserGroupAdmin(task.groupId)) return task;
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
        if (!isUserGroupAdmin(task.groupId)) return task;
        return {
          ...task,
          updatedAt: "Just now",
          status: task.status === "Active" ? "Completed" : "Active",
        };
      })
    );
  };

  return (
    <TasksContext.Provider
      value={{
        tasks,
        isHydrated,
        createTask,
        toggleTaskItem,
        addTaskItem,
        updateTaskItem,
        removeTaskItem,
        updateTaskPermissions,
        toggleTaskStatus,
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
