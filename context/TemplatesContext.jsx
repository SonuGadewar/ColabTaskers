import { INITIAL_TEMPLATES } from "@/constants/mockGroups";
import { useGroups } from "@/context/GroupsContext";
import { createContext, useContext, useEffect, useState } from "react";

const TemplatesContext = createContext(null);

export const TemplatesProvider = ({ children }) => {
  const { groups } = useGroups();
  const [templates, setTemplates] = useState(INITIAL_TEMPLATES);

  // Prune templates when a group is left or deleted.
  useEffect(() => {
    const activeGroupIds = new Set(groups.map((grp) => grp.id));
    setTemplates((prev) =>
      prev.filter((tpl) => activeGroupIds.has(tpl.groupId))
    );
  }, [groups]);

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
    <TemplatesContext.Provider
      value={{
        templates,
        createTemplate,
        updateTemplate,
        deleteTemplate,
      }}
    >
      {children}
    </TemplatesContext.Provider>
  );
};

export const useTemplates = () => {
  const ctx = useContext(TemplatesContext);
  if (!ctx) {
    throw new Error("useTemplates must be used within a TemplatesProvider");
  }
  return ctx;
};
