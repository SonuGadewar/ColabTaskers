import { Colors, Fonts } from "@/constants/GlobalColors";
import { getCategoryMeta } from "@/constants/mockGroups";
import { useTasks } from "@/context/TasksContext";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const TaskDetailScreen = () => {
  const { id } = useLocalSearchParams();
  const taskId = Array.isArray(id) ? id[0] : id;

  const {
    groups,
    tasks,
    toggleTaskItem,
    addTaskItem,
    removeTaskItem,
    toggleTaskStatus,
  } = useTasks();

  const [itemName, setItemName] = useState("");
  const [itemQty, setItemQty] = useState("");

  const task = useMemo(
    () => tasks.find((entry) => entry.id === taskId),
    [tasks, taskId]
  );

  const group = useMemo(
    () => groups.find((grp) => grp.id === task?.groupId),
    [groups, task]
  );

  if (!task) {
    return (
      <SafeAreaView style={styles.screenWrap} edges={["top", "bottom"]}>
        <View style={styles.headerBar}>
          <Pressable
            onPress={() => router.back()}
            style={styles.iconButton}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="arrow-back" size={24} color={Colors.primary} />
          </Pressable>
          <Text style={styles.headerTitle}>Task</Text>
        </View>
        <View style={styles.missingWrap}>
          <Text style={styles.missingText}>Task not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const category = getCategoryMeta(task.category);
  const totalItems = task.items.length;
  const completedItems = task.items.filter((item) => item.completed).length;
  const progress = totalItems > 0 ? completedItems / totalItems : 0;
  const isCompleted = task.status === "Completed";

  const handleAddItem = () => {
    const trimmed = itemName.trim();
    if (!trimmed) return;
    addTaskItem(task.id, { name: trimmed, quantity: itemQty });
    setItemName("");
    setItemQty("");
  };

  const handleToggleCompleteTask = () => {
    toggleTaskStatus(task.id);
    if (!isCompleted) {
      router.back();
    }
  };

  return (
    <SafeAreaView style={styles.screenWrap} edges={["top", "bottom"]}>
      <View style={styles.headerBar}>
        <View style={styles.headerLeft}>
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [
              styles.iconButton,
              pressed && styles.pressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="arrow-back" size={24} color={Colors.primary} />
          </Pressable>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {task.title}
          </Text>
        </View>

        <Pressable
          onPress={handleToggleCompleteTask}
          style={({ pressed }) => [
            styles.statusBtn,
            isCompleted && styles.statusBtnReopen,
            pressed && styles.pressed,
          ]}
          accessibilityRole="button"
        >
          <Ionicons
            name={isCompleted ? "refresh-outline" : "checkmark-circle-outline"}
            size={16}
            color={isCompleted ? Colors.primary : Colors.textInverse}
          />
          <Text
            style={[
              styles.statusBtnText,
              isCompleted && styles.statusBtnTextReopen,
            ]}
          >
            {isCompleted ? "Reopen" : "Complete"}
          </Text>
        </Pressable>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.flexOne}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.summaryCard}>
            <View style={styles.badgeRow}>
              <View
                style={[styles.categoryBadge, { backgroundColor: category.bg }]}
              >
                <Ionicons
                  name={category.icon}
                  size={14}
                  color={category.color}
                />
                <Text style={[styles.categoryText, { color: category.color }]}>
                  {category.label}
                </Text>
              </View>

              <View style={styles.groupBadge}>
                <Text style={styles.groupBadgeText}>
                  {group?.emoji || "📝"} {group?.name || "Personal"}
                </Text>
              </View>
            </View>

            <View style={styles.progressHeader}>
              <Text style={styles.progressLabel}>Checklist Progress</Text>
              <Text style={styles.progressCount}>
                {completedItems}/{totalItems} items
              </Text>
            </View>
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${Math.round(progress * 100)}%`,
                    backgroundColor: category.color,
                  },
                ]}
              />
            </View>
          </View>

          <View style={styles.addItemCard}>
            <Text style={styles.addItemLabel}>Add Item</Text>
            <View style={styles.addItemRow}>
              <TextInput
                value={itemName}
                onChangeText={setItemName}
                placeholder="Item name..."
                placeholderTextColor={Colors.textMuted}
                style={[styles.input, styles.nameInput]}
                returnKeyType="done"
                onSubmitEditing={handleAddItem}
              />
              <TextInput
                value={itemQty}
                onChangeText={setItemQty}
                placeholder="Qty"
                placeholderTextColor={Colors.textMuted}
                style={[styles.input, styles.qtyInput]}
                returnKeyType="done"
                onSubmitEditing={handleAddItem}
              />
              <Pressable
                onPress={handleAddItem}
                disabled={!itemName.trim()}
                style={({ pressed }) => [
                  styles.addBtn,
                  !itemName.trim() && styles.addBtnDisabled,
                  pressed && styles.pressed,
                ]}
                accessibilityRole="button"
                accessibilityLabel="Add item"
              >
                <Ionicons name="add" size={22} color={Colors.textInverse} />
              </Pressable>
            </View>
          </View>

          <View style={styles.itemsListCard}>
            <Text style={styles.sectionTitle}>Items</Text>
            {task.items.length === 0 ? (
              <Text style={styles.emptyItemsText}>
                No items added yet. Use the field above to add your first item.
              </Text>
            ) : (
              <View style={styles.itemRows}>
                {task.items.map((item) => (
                  <View key={item.id} style={styles.itemRow}>
                    <Pressable
                      onPress={() => toggleTaskItem(task.id, item.id)}
                      style={styles.itemCheckTap}
                      accessibilityRole="checkbox"
                      accessibilityState={{ checked: item.completed }}
                    >
                      <View
                        style={[
                          styles.checkbox,
                          item.completed && {
                            backgroundColor: category.color,
                            borderColor: category.color,
                          },
                        ]}
                      >
                        {item.completed && (
                          <Ionicons
                            name="checkmark"
                            size={14}
                            color={Colors.textInverse}
                          />
                        )}
                      </View>
                      <View style={styles.itemTextBlock}>
                        <Text
                          style={[
                            styles.itemName,
                            item.completed && styles.itemNameDone,
                          ]}
                        >
                          {item.name}
                        </Text>
                        {Boolean(item.quantity) && (
                          <Text style={styles.itemQty}>{item.quantity}</Text>
                        )}
                      </View>
                    </Pressable>

                    <Pressable
                      onPress={() => removeTaskItem(task.id, item.id)}
                      style={styles.deleteBtn}
                      accessibilityRole="button"
                      accessibilityLabel={`Remove ${item.name}`}
                    >
                      <Ionicons
                        name="trash-outline"
                        size={18}
                        color={Colors.textMuted}
                      />
                    </Pressable>
                  </View>
                ))}
              </View>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default TaskDetailScreen;

const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
  },
  screenWrap: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  headerBar: {
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerLeft: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingRight: 8,
  },
  iconButton: {
    padding: 6,
    borderRadius: 9999,
  },
  pressed: {
    opacity: 0.8,
  },
  headerTitle: {
    flex: 1,
    fontSize: Fonts.size.lg,
    fontWeight: Fonts.weight.bold,
    color: Colors.textPrimary,
  },
  statusBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: Colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 9999,
  },
  statusBtnReopen: {
    backgroundColor: Colors.primarySoft,
    borderWidth: 1,
    borderColor: Colors.primarySoftBorder,
  },
  statusBtnText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.bold,
    color: Colors.textInverse,
  },
  statusBtnTextReopen: {
    color: Colors.primary,
  },
  scrollContent: {
    padding: 16,
    gap: 14,
    paddingBottom: 32,
  },
  summaryCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    boxShadow: Colors.shadowCard,
  },
  badgeRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  categoryBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  categoryText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.semibold,
  },
  groupBadge: {
    backgroundColor: Colors.inputBackground,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  groupBadgeText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.medium,
    color: Colors.textSecondary,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: Fonts.size.sm,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textPrimary,
  },
  progressCount: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textSecondary,
  },
  progressTrack: {
    height: 8,
    borderRadius: 9999,
    backgroundColor: Colors.inputBackground,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 9999,
  },
  addItemCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    boxShadow: Colors.shadowCard,
  },
  addItemLabel: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  addItemRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  input: {
    backgroundColor: Colors.inputBackground,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: Fonts.size.sm,
    color: Colors.textPrimary,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  nameInput: {
    flex: 1,
  },
  qtyInput: {
    width: 78,
  },
  addBtn: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  addBtnDisabled: {
    opacity: 0.45,
  },
  itemsListCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    boxShadow: Colors.shadowCard,
  },
  sectionTitle: {
    fontSize: Fonts.size.base,
    fontWeight: Fonts.weight.bold,
    color: Colors.textPrimary,
    marginBottom: 10,
  },
  emptyItemsText: {
    fontSize: Fonts.size.sm,
    color: Colors.textMuted,
    paddingVertical: 10,
  },
  itemRows: {
    gap: 4,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  itemCheckTap: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingRight: 8,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.outlineVariant,
    alignItems: "center",
    justifyContent: "center",
  },
  itemTextBlock: {
    flex: 1,
  },
  itemName: {
    fontSize: Fonts.size.base,
    fontWeight: Fonts.weight.medium,
    color: Colors.textPrimary,
  },
  itemNameDone: {
    textDecorationLine: "line-through",
    color: Colors.textMuted,
  },
  itemQty: {
    fontSize: Fonts.size.xs,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  deleteBtn: {
    padding: 6,
  },
  missingWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  missingText: {
    fontSize: Fonts.size.base,
    color: Colors.textSecondary,
  },
});
