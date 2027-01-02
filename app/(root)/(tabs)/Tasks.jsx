import NewTaskModal from "@/app/components/tasks/NewTaskModal";
import TaskCard from "@/app/components/tasks/TaskCard";
import { Colors, Fonts } from "@/constants/GlobalColors";
import { TASK_CATEGORIES } from "@/constants/AppConstants";
import { useGroups } from "@/context/GroupsContext";
import { useTasks } from "@/context/TasksContext";
import { useTemplates } from "@/context/TemplatesContext";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const FILTER_OPTIONS = [
  { id: "All", label: "All", icon: "layers-outline" },
  ...TASK_CATEGORIES,
];

const Tasks = () => {
  const { groups } = useGroups();
  const { templates } = useTemplates();
  const { tasks, createTask } = useTasks();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isNewTaskOpen, setIsNewTaskOpen] = useState(false);

  const activeTasks = useMemo(
    () => tasks.filter((task) => task.status === "Active"),
    [tasks],
  );

  const filteredTasks = useMemo(() => {
    if (selectedCategory === "All") return activeTasks;
    return activeTasks.filter((task) => task.category === selectedCategory);
  }, [activeTasks, selectedCategory]);

  const categoryCounts = useMemo(() => {
    const counts = { All: activeTasks.length };
    for (const cat of TASK_CATEGORIES) {
      counts[cat.id] = activeTasks.filter(
        (task) => task.category === cat.id,
      ).length;
    }
    return counts;
  }, [activeTasks]);

  const groupMap = useMemo(() => {
    const map = {};
    for (const grp of groups) {
      map[grp.id] = grp;
    }
    return map;
  }, [groups]);

  const handleOpenTask = (task) => {
    router.push({
      pathname: "/(root)/task/[id]",
      params: { id: task.id },
    });
  };

  const handleCreateTask = ({
    title,
    category,
    groupId,
    allowMemberAdd,
    allowMemberDelete,
    items,
  }) => {
    const created = createTask({
      title,
      category,
      groupId,
      allowMemberAdd,
      allowMemberDelete,
      items,
    });
    setSelectedCategory("All");
    handleOpenTask(created);
  };

  return (
    <SafeAreaView style={styles.screenWrap} edges={["top"]}>
      <View style={styles.headerRow}>
        <View style={styles.titleGroup}>
          <Text style={styles.screenTitle}>Active Tasks</Text>
          <View style={styles.countBadge}>
            <Text style={styles.countBadgeText}>{activeTasks.length}</Text>
          </View>
        </View>

        <Pressable
          onPress={() => setIsNewTaskOpen(true)}
          style={({ pressed }) => [
            styles.newTaskBtn,
            pressed && styles.btnPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Create new task"
        >
          <Ionicons name="add" size={18} color={Colors.textInverse} />
          <Text style={styles.newTaskBtnText}>New Task</Text>
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterBar}
        contentContainerStyle={styles.filterContent}
      >
        {FILTER_OPTIONS.map((option) => {
          const isSelected = selectedCategory === option.id;
          const count = categoryCounts[option.id] ?? 0;

          return (
            <Pressable
              key={option.id}
              onPress={() => setSelectedCategory(option.id)}
              style={({ pressed }) => [
                styles.filterChip,
                isSelected && styles.filterChipActive,
                pressed && styles.chipPressed,
              ]}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
            >
              <Ionicons
                name={option.icon}
                size={15}
                color={isSelected ? Colors.textInverse : Colors.textSecondary}
              />
              <Text
                style={[
                  styles.filterChipText,
                  isSelected && styles.filterChipTextActive,
                ]}
              >
                {option.label}
              </Text>
              <View
                style={[
                  styles.filterCount,
                  isSelected && styles.filterCountActive,
                ]}
              >
                <Text
                  style={[
                    styles.filterCountText,
                    isSelected && styles.filterCountTextActive,
                  ]}
                >
                  {count}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      >
        {filteredTasks.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIconCircle}>
              <Ionicons
                name="checkmark-done-outline"
                size={28}
                color={Colors.primary}
              />
            </View>
            <Text style={styles.emptyTitle}>
              {selectedCategory === "All"
                ? "No active tasks"
                : `No active ${selectedCategory.toLowerCase()} tasks`}
            </Text>
            <Text style={styles.emptySubtitle}>
              Tap New Task to start a shopping, packing, or memo list.
            </Text>
            <Pressable
              onPress={() => setIsNewTaskOpen(true)}
              style={({ pressed }) => [
                styles.emptyActionBtn,
                pressed && styles.btnPressed,
              ]}
            >
              <Text style={styles.emptyActionText}>Create a Task</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.cardStack}>
            {filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                group={groupMap[task.groupId]}
                onPress={() => handleOpenTask(task)}
              />
            ))}
          </View>
        )}
      </ScrollView>

      <NewTaskModal
        visible={isNewTaskOpen}
        groups={groups}
        templates={templates}
        defaultCategory={
          selectedCategory === "All" ? "Shopping" : selectedCategory
        }
        onClose={() => setIsNewTaskOpen(false)}
        onCreate={handleCreateTask}
      />
    </SafeAreaView>
  );
};

export default Tasks;

const styles = StyleSheet.create({
  screenWrap: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 12,
  },
  titleGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  screenTitle: {
    fontSize: Fonts.size.xl,
    fontWeight: Fonts.weight.bold,
    color: Colors.textPrimary,
  },
  countBadge: {
    backgroundColor: Colors.badgeBackground,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 9999,
  },
  countBadgeText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.bold,
    color: Colors.badgeText,
  },
  newTaskBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 9999,
    boxShadow: Colors.shadowCard,
  },
  newTaskBtnText: {
    fontSize: Fonts.size.sm,
    fontWeight: Fonts.weight.bold,
    color: Colors.textInverse,
  },
  btnPressed: {
    transform: [{ scale: 0.96 }],
  },
  filterBar: {
    flexGrow: 0,
    flexShrink: 0,
    marginBottom: 8,
  },
  filterContent: {
    paddingHorizontal: 18,
    gap: 8,
    paddingVertical: 4,
    alignItems: "center",
  },
  filterChip: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 36,
    gap: 6,
    backgroundColor: Colors.surface,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  filterChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  chipPressed: {
    opacity: 0.88,
  },
  filterChipText: {
    fontSize: Fonts.size.sm,
    lineHeight: 18,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textSecondary,
    includeFontPadding: false,
  },
  filterChipTextActive: {
    color: Colors.textInverse,
  },
  filterCount: {
    backgroundColor: Colors.inputBackground,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 9999,
  },
  filterCountActive: {
    backgroundColor: "rgba(255, 255, 255, 0.22)",
  },
  filterCountText: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: Fonts.weight.bold,
    color: Colors.textSecondary,
    includeFontPadding: false,
  },
  filterCountTextActive: {
    color: Colors.textInverse,
  },
  listContent: {
    paddingHorizontal: 18,
    paddingTop: 6,
    paddingBottom: 32,
  },
  cardStack: {
    gap: 12,
  },
  emptyCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 28,
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginTop: 12,
  },
  emptyIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: Fonts.size.lg,
    fontWeight: Fonts.weight.bold,
    color: Colors.textPrimary,
  },
  emptySubtitle: {
    fontSize: Fonts.size.sm,
    color: Colors.textSecondary,
    textAlign: "center",
    marginTop: 6,
    marginBottom: 16,
  },
  emptyActionBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 9999,
  },
  emptyActionText: {
    fontSize: Fonts.size.sm,
    fontWeight: Fonts.weight.bold,
    color: Colors.textInverse,
  },
});
