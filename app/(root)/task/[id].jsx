import ItemSuggestionsList from "@/app/components/items/ItemSuggestionsList";
import EditTaskItemModal from "@/app/components/tasks/EditTaskItemModal";
import { Colors, Fonts } from "@/constants/GlobalColors";
import {
  formatQuantityUnit,
  getCategoryMeta,
  ITEM_UNIT_OPTIONS,
} from "@/constants/AppConstants";
import { CURRENT_USER } from "@/constants/mockGroups";
import { useGroups } from "@/context/GroupsContext";
import { useItems } from "@/context/ItemsContext";
import { useTasks } from "@/context/TasksContext";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const TaskDetailScreen = () => {
  const { id } = useLocalSearchParams();
  const taskId = Array.isArray(id) ? id[0] : id;

  const { groups } = useGroups();
  const { catalogItems } = useItems();
  const {
    tasks,
    toggleTaskItem,
    addTaskItem,
    updateTaskItem,
    removeTaskItem,
    updateTaskPermissions,
    toggleTaskStatus,
  } = useTasks();

  const [itemName, setItemName] = useState("");
  const [itemQty, setItemQty] = useState("");
  const [itemUnit, setItemUnit] = useState("");
  const [selectedAssigneeId, setSelectedAssigneeId] = useState(null);
  const [forMeFirst, setForMeFirst] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const task = useMemo(
    () => tasks.find((entry) => entry.id === taskId),
    [tasks, taskId]
  );

  const group = useMemo(
    () => groups.find((grp) => grp.id === task?.groupId),
    [groups, task]
  );

  const forMeCount = useMemo(() => {
    if (!task?.items) return 0;
    return task.items.filter(
      (item) => item.assignedTo?.id === CURRENT_USER.id
    ).length;
  }, [task]);

  const displayedItems = useMemo(() => {
    if (!task?.items) return [];
    if (!forMeFirst) return task.items;
    const mine = [];
    const others = [];
    for (const item of task.items) {
      if (item.assignedTo?.id === CURRENT_USER.id) {
        mine.push(item);
      } else {
        others.push(item);
      }
    }
    return [...mine, ...others];
  }, [task, forMeFirst]);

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
  const isAdmin = group?.isAdmin ?? true;
  const canAddItems = isAdmin || task.allowMemberAdd !== false;
  const canDeleteItems = isAdmin || task.allowMemberDelete !== false;

  const isCollaborativeGroup = (group?.members?.length || 0) > 1;

  const handleSelectSuggestion = (catalogItem) => {
    setItemName(catalogItem.name);
    if (catalogItem.unit) {
      setItemUnit(catalogItem.unit);
    }
  };

  const handleAddItem = () => {
    const trimmed = itemName.trim();
    if (!trimmed) return;
    const assigneeMember = group?.members?.find(
      (member) => member.id === selectedAssigneeId
    );
    addTaskItem(task.id, {
      name: trimmed,
      quantity: itemQty.trim(),
      unit: itemUnit,
      assignedTo: assigneeMember
        ? {
            id: assigneeMember.id,
            name: assigneeMember.name,
            avatar: assigneeMember.avatar,
          }
        : null,
    });
    setItemName("");
    setItemQty("");
    setItemUnit("");
    setSelectedAssigneeId(null);
  };

  const handleToggleCompleteTask = () => {
    if (!isAdmin) return;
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

        {isAdmin ? (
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
              name={
                isCompleted ? "refresh-outline" : "checkmark-circle-outline"
              }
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
        ) : (
          <View style={styles.readOnlyStatusBadge}>
            <Text style={styles.readOnlyStatusText}>{task.status}</Text>
          </View>
        )}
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

            {isAdmin && !group?.isDefault && (
              <View style={styles.permissionsPanel}>
                <Text style={styles.permissionsHeading}>
                  Member Permissions
                </Text>
                <View style={styles.permissionSwitchRow}>
                  <Text style={styles.permissionSwitchLabel}>
                    Members can add items
                  </Text>
                  <Switch
                    value={task.allowMemberAdd !== false}
                    onValueChange={(val) =>
                      updateTaskPermissions(task.id, { allowMemberAdd: val })
                    }
                    trackColor={{
                      false: Colors.border,
                      true: Colors.primary,
                    }}
                    thumbColor={Colors.surface}
                  />
                </View>
                <View style={styles.permissionSwitchRow}>
                  <Text style={styles.permissionSwitchLabel}>
                    Members can delete items
                  </Text>
                  <Switch
                    value={task.allowMemberDelete !== false}
                    onValueChange={(val) =>
                      updateTaskPermissions(task.id, {
                        allowMemberDelete: val,
                      })
                    }
                    trackColor={{
                      false: Colors.border,
                      true: Colors.primary,
                    }}
                    thumbColor={Colors.surface}
                  />
                </View>
              </View>
            )}

            {!isAdmin && (!canAddItems || !canDeleteItems) && (
              <View style={styles.restrictedBanner}>
                <Ionicons
                  name="lock-closed-outline"
                  size={15}
                  color={Colors.textSecondary}
                />
                <Text style={styles.restrictedBannerText}>
                  {!canAddItems && !canDeleteItems
                    ? "Only group admins can add or delete items in this task."
                    : !canAddItems
                      ? "Only group admins can add items to this task."
                      : "Only group admins can delete items from this task."}
                </Text>
              </View>
            )}
          </View>

          {canAddItems && (
            <View style={styles.addItemCard}>
              <Text style={styles.addItemLabel}>Add Item</Text>
              <View style={styles.addItemRow}>
                <TextInput
                  value={itemName}
                  onChangeText={setItemName}
                  placeholder="Item name..."
                  placeholderTextColor={Colors.textMuted}
                  style={[styles.input, styles.nameInput]}
                  returnKeyType="next"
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

              <ItemSuggestionsList
                query={itemName}
                catalogItems={catalogItems}
                onSelect={handleSelectSuggestion}
              />

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.unitChipsScroll}
              >
                {ITEM_UNIT_OPTIONS.map((unit) => {
                  const isSelected = itemUnit === unit;
                  return (
                    <Pressable
                      key={unit}
                      onPress={() => setItemUnit(isSelected ? "" : unit)}
                      style={[
                        styles.unitChip,
                        isSelected && styles.unitChipSelected,
                      ]}
                      accessibilityRole="button"
                      accessibilityState={{ selected: isSelected }}
                    >
                      <Text
                        style={[
                          styles.unitChipText,
                          isSelected && styles.unitChipTextSelected,
                        ]}
                      >
                        {unit}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>

              {isCollaborativeGroup && (
                <View style={styles.assignRowWrap}>
                  <Text style={styles.assignLabel}>Assign to</Text>
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.assigneeChipsScroll}
                  >
                    <Pressable
                      onPress={() => setSelectedAssigneeId(null)}
                      style={[
                        styles.assigneeChip,
                        selectedAssigneeId === null &&
                          styles.assigneeChipSelected,
                      ]}
                    >
                      <Text
                        style={[
                          styles.assigneeChipText,
                          selectedAssigneeId === null &&
                            styles.assigneeChipTextSelected,
                        ]}
                      >
                        Anyone
                      </Text>
                    </Pressable>

                    {group.members.map((member) => {
                      const isSelected = selectedAssigneeId === member.id;
                      const isMe = member.id === CURRENT_USER.id;
                      return (
                        <Pressable
                          key={member.id}
                          onPress={() =>
                            setSelectedAssigneeId(isSelected ? null : member.id)
                          }
                          style={[
                            styles.assigneeChip,
                            isSelected && styles.assigneeChipSelected,
                          ]}
                        >
                          {member.avatar && (
                            <Image
                              source={member.avatar}
                              style={styles.assigneeAvatar}
                            />
                          )}
                          <Text
                            style={[
                              styles.assigneeChipText,
                              isSelected && styles.assigneeChipTextSelected,
                            ]}
                          >
                            {isMe ? `Me (${member.name})` : member.name}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </ScrollView>
                </View>
              )}
            </View>
          )}

          <View style={styles.itemsListCard}>
            <View style={styles.itemsHeaderRow}>
              <Text style={styles.sectionTitle}>Items</Text>
              {(isCollaborativeGroup || forMeCount > 0) && (
                <View style={styles.itemsFilterRow}>
                  <Pressable
                    onPress={() => setForMeFirst(false)}
                    style={[
                      styles.listFilterChip,
                      !forMeFirst && styles.listFilterChipActive,
                    ]}
                    accessibilityRole="button"
                    accessibilityState={{ selected: !forMeFirst }}
                  >
                    <Text
                      style={[
                        styles.listFilterChipText,
                        !forMeFirst && styles.listFilterChipTextActive,
                      ]}
                    >
                      All
                    </Text>
                  </Pressable>
                  <Pressable
                    onPress={() => setForMeFirst(true)}
                    style={[
                      styles.listFilterChip,
                      forMeFirst && styles.listFilterChipActive,
                    ]}
                    accessibilityRole="button"
                    accessibilityState={{ selected: forMeFirst }}
                  >
                    <Text
                      style={[
                        styles.listFilterChipText,
                        forMeFirst && styles.listFilterChipTextActive,
                      ]}
                    >
                      For me{forMeCount > 0 ? ` (${forMeCount})` : ""}
                    </Text>
                  </Pressable>
                </View>
              )}
            </View>
            {task.items.length === 0 ? (
              <Text style={styles.emptyItemsText}>
                No items added yet. Use the field above to add your first item.
              </Text>
            ) : (
              <View style={styles.itemRows}>
                {displayedItems.map((item) => {
                  const isMine = item.assignedTo?.id === CURRENT_USER.id;
                  const qtyDisplay = formatQuantityUnit(
                    item.quantity,
                    item.unit
                  );
                  return (
                    <View
                      key={item.id}
                      style={[
                        styles.itemRow,
                        forMeFirst && isMine && styles.itemRowHighlighted,
                      ]}
                    >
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
                          {(Boolean(qtyDisplay) ||
                            Boolean(item.assignedTo)) && (
                            <View style={styles.itemMetaRow}>
                              {Boolean(qtyDisplay) && (
                                <Text style={styles.itemQty}>{qtyDisplay}</Text>
                              )}
                              {Boolean(item.assignedTo) && (
                                <View
                                  style={[
                                    styles.itemAssigneePill,
                                    isMine && styles.itemAssigneePillMine,
                                  ]}
                                >
                                  {item.assignedTo.avatar && (
                                    <Image
                                      source={item.assignedTo.avatar}
                                      style={styles.itemAssigneeAvatar}
                                    />
                                  )}
                                  <Text
                                    style={[
                                      styles.itemAssigneeText,
                                      isMine && styles.itemAssigneeTextMine,
                                    ]}
                                  >
                                    {isMine
                                      ? "For you"
                                      : `For ${item.assignedTo.name}`}
                                  </Text>
                                </View>
                              )}
                            </View>
                          )}
                        </View>
                      </Pressable>

                      <View style={styles.itemActionsRow}>
                        {isAdmin && (
                          <Pressable
                            onPress={() => setEditingItem(item)}
                            style={styles.actionIconBtn}
                            accessibilityRole="button"
                            accessibilityLabel={`Edit ${item.name}`}
                          >
                            <Ionicons
                              name="pencil-outline"
                              size={17}
                              color={Colors.textSecondary}
                            />
                          </Pressable>
                        )}

                        {canDeleteItems && (
                          <Pressable
                            onPress={() => removeTaskItem(task.id, item.id)}
                            style={styles.actionIconBtn}
                            accessibilityRole="button"
                            accessibilityLabel={`Remove ${item.name}`}
                          >
                            <Ionicons
                              name="trash-outline"
                              size={18}
                              color={Colors.textMuted}
                            />
                          </Pressable>
                        )}
                      </View>
                    </View>
                  );
                })}
              </View>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <EditTaskItemModal
        visible={Boolean(editingItem)}
        item={editingItem}
        members={group?.members || []}
        isCollaborativeGroup={isCollaborativeGroup}
        onClose={() => setEditingItem(null)}
        onSave={(updates) => {
          if (editingItem) {
            updateTaskItem(task.id, editingItem.id, updates);
          }
        }}
      />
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
  readOnlyStatusBadge: {
    backgroundColor: Colors.badgeBackground,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 9999,
  },
  readOnlyStatusText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.semibold,
    color: Colors.badgeText,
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
    width: 72,
  },
  unitChipsScroll: {
    gap: 6,
    paddingTop: 10,
    paddingBottom: 2,
    alignItems: "center",
  },
  unitChip: {
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 9999,
    backgroundColor: Colors.inputBackground,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  unitChipSelected: {
    backgroundColor: Colors.primarySoft,
    borderColor: Colors.primary,
  },
  unitChipText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.medium,
    color: Colors.textSecondary,
    includeFontPadding: false,
  },
  unitChipTextSelected: {
    color: Colors.primary,
    fontWeight: Fonts.weight.semibold,
  },
  assignRowWrap: {
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  assignLabel: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  assigneeChipsScroll: {
    gap: 8,
    alignItems: "center",
  },
  assigneeChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 9999,
    backgroundColor: Colors.inputBackground,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  assigneeChipSelected: {
    backgroundColor: Colors.primarySoft,
    borderColor: Colors.primary,
  },
  assigneeAvatar: {
    width: 18,
    height: 18,
    borderRadius: 9,
  },
  assigneeChipText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.medium,
    color: Colors.textSecondary,
    includeFontPadding: false,
  },
  assigneeChipTextSelected: {
    color: Colors.primary,
    fontWeight: Fonts.weight.semibold,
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
  },
  itemsHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
    gap: 8,
  },
  itemsFilterRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  listFilterChip: {
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 9999,
    backgroundColor: Colors.inputBackground,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  listFilterChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  listFilterChipText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textSecondary,
    includeFontPadding: false,
  },
  listFilterChipTextActive: {
    color: Colors.textInverse,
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
  itemRowHighlighted: {
    backgroundColor: "rgba(37, 99, 235, 0.04)",
    borderRadius: 10,
    paddingHorizontal: 8,
    marginHorizontal: -8,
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
  itemMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 4,
  },
  itemQty: {
    fontSize: Fonts.size.xs,
    color: Colors.textSecondary,
  },
  itemAssigneePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.inputBackground,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 9999,
  },
  itemAssigneePillMine: {
    backgroundColor: Colors.primarySoft,
  },
  itemAssigneeAvatar: {
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  itemAssigneeText: {
    fontSize: 11,
    fontWeight: Fonts.weight.medium,
    color: Colors.textSecondary,
  },
  itemAssigneeTextMine: {
    color: Colors.primary,
    fontWeight: Fonts.weight.semibold,
  },
  itemActionsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  actionIconBtn: {
    padding: 6,
    borderRadius: 9999,
  },
  permissionsPanel: {
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: 6,
  },
  permissionsHeading: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  permissionSwitchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  permissionSwitchLabel: {
    fontSize: Fonts.size.sm,
    color: Colors.textPrimary,
  },
  restrictedBanner: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: Colors.inputBackground,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
  },
  restrictedBannerText: {
    flex: 1,
    fontSize: Fonts.size.xs,
    color: Colors.textSecondary,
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
