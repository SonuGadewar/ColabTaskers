import { INITIAL_GROUPS, INITIAL_TASKS } from "@/constants/mockGroups";
import { createContext, useContext, useState } from "react";

const SONU_AVATAR = require("../assets/images/avatars/member-sonu.jpg");

const TasksContext = createContext(null);

export const TasksProvider = ({ children }) => {
  const [groups] = useState(INITIAL_GROUPS);
  const [tasks, setTasks] = useState(INITIAL_TASKS);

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

  return (
    <TasksContext.Provider
      value={{
        groups,
        tasks,
        createTask,
        toggleTaskItem,
        addTaskItem,
        removeTaskItem,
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
