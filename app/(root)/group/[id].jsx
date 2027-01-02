import MembersSection from "@/app/components/group/MembersSection";
import ShoppingListsSection from "@/app/components/group/ShoppingListsSection";
import TemplateModal from "@/app/components/group/TemplateModal";
import TemplatesSection from "@/app/components/group/TemplatesSection";
import NewTaskModal from "@/app/components/tasks/NewTaskModal";
import { Colors, Fonts } from "@/constants/GlobalColors";
import { getGroupDetails } from "@/constants/mockGroups";
import { useGroups } from "@/context/GroupsContext";
import { useItems } from "@/context/ItemsContext";
import { useTasks } from "@/context/TasksContext";
import { useTemplates } from "@/context/TemplatesContext";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const DEFAULT_AVATAR = require("../../../assets/images/user.png");

const GroupDetailScreen = () => {
  const { id, name, emoji } = useLocalSearchParams();
  const groupId = Array.isArray(id) ? id[0] : id;
  const fallbackName = Array.isArray(name) ? name[0] : name;
  const fallbackEmoji = Array.isArray(emoji) ? emoji[0] : emoji;

  const { groups, leaveGroup, deleteGroup } = useGroups();
  const { tasks, createTask } = useTasks();
  const { catalogItems } = useItems();
  const { templates, createTemplate, updateTemplate, deleteTemplate } =
    useTemplates();

  const group = useMemo(() => {
    const match = groups.find((entry) => entry.id === groupId);
    if (match) return match;
    return getGroupDetails(groupId, {
      name: fallbackName,
      emoji: fallbackEmoji,
    });
  }, [groups, groupId, fallbackName, fallbackEmoji]);

  const [members, setMembers] = useState(group.members);
  const [isNewListOpen, setIsNewListOpen] = useState(false);
  const [initialTemplateId, setInitialTemplateId] = useState(null);
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const canLeaveGroup = !group.isAdmin && !group.isDefault;
  const canDeleteGroup = Boolean(group.isAdmin && !group.isDefault);

  const groupTemplates = useMemo(
    () => templates.filter((tpl) => tpl.groupId === group.id),
    [templates, group.id]
  );

  const shoppingLists = useMemo(
    () =>
      tasks
        .filter((task) => task.groupId === group.id)
        .map((task) => ({
          id: task.id,
          title: task.title,
          itemCount: task.items?.length || 0,
          status: task.status,
          createdBy: task.createdBy,
          creatorAvatar: task.creatorAvatar,
        })),
    [tasks, group.id]
  );

  useEffect(() => {
    setMembers(group.members);
  }, [group]);

  const handleInviteSubmit = (query) => {
    const label = query.includes("@") ? query.split("@")[0] : query;
    const displayName = label.charAt(0).toUpperCase() + label.slice(1);
    setMembers((prev) => [
      ...prev,
      {
        id: `member-${Date.now()}`,
        name: displayName,
        isAdmin: false,
        avatar: DEFAULT_AVATAR,
      },
    ]);
  };

  const handleCreateTask = ({
    title,
    category,
    groupId: targetGroupId,
    allowMemberAdd,
    allowMemberDelete,
    items,
  }) => {
    createTask({
      title,
      category,
      groupId: targetGroupId || group.id,
      allowMemberAdd,
      allowMemberDelete,
      items,
    });
  };

  const handleSaveTemplate = ({ title, category, items }) => {
    if (editingTemplate) {
      updateTemplate(editingTemplate.id, { title, category, items });
    } else {
      createTemplate({ groupId: group.id, title, category, items });
    }
  };

  const handleLeaveGroup = () => {
    setIsMenuOpen(false);
    if (!canLeaveGroup) {
      Alert.alert(
        "Cannot Leave Group",
        "Group admins cannot leave the group."
      );
      return;
    }

    Alert.alert(
      "Leave Group",
      `Are you sure you want to leave "${group.name}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Leave",
          style: "destructive",
          onPress: () => {
            const left = leaveGroup(group.id);
            if (left) {
              router.back();
            }
          },
        },
      ]
    );
  };

  const handleDeleteGroup = () => {
    setIsMenuOpen(false);
    if (!canDeleteGroup) {
      Alert.alert(
        "Cannot Delete Group",
        group.isDefault
          ? "The default Personal group cannot be deleted."
          : "Only group admins can delete this group."
      );
      return;
    }

    Alert.alert(
      "Delete Group",
      `Delete "${group.name}" and all its tasks and templates? This cannot be undone.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            const deleted = deleteGroup(group.id);
            if (deleted) {
              router.back();
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.screenWrap} edges={["top", "bottom"]}>
      {/* Top App Bar */}
      <View style={styles.headerBar}>
        <View style={styles.headerLeft}>
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [
              styles.iconButton,
              pressed && styles.iconButtonPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="arrow-back" size={24} color={Colors.primary} />
          </Pressable>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {group.emoji} {group.name}
          </Text>
        </View>

        <Pressable
          onPress={() => setIsMenuOpen(true)}
          style={({ pressed }) => [
            styles.iconButton,
            pressed && styles.iconButtonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Group menu"
        >
          <Ionicons
            name="ellipsis-vertical"
            size={20}
            color={Colors.textSecondary}
          />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <MembersSection
          members={members}
          onInviteSubmit={handleInviteSubmit}
        />

        <TemplatesSection
          templates={groupTemplates}
          isAdmin={Boolean(group.isAdmin)}
          onNewTemplatePress={() => {
            setEditingTemplate(null);
            setIsTemplateModalOpen(true);
          }}
          onTemplatePress={(tpl) => {
            setEditingTemplate(tpl);
            setIsTemplateModalOpen(true);
          }}
          onUseTemplatePress={(tpl) => {
            setInitialTemplateId(tpl.id);
            setIsNewListOpen(true);
          }}
        />

        <ShoppingListsSection
          lists={shoppingLists}
          onNewListPress={() => {
            setInitialTemplateId(null);
            setIsNewListOpen(true);
          }}
          onListPress={(item) =>
            router.push({
              pathname: "/(root)/task/[id]",
              params: { id: item.id, title: item.title },
            })
          }
        />
      </ScrollView>

      <NewTaskModal
        visible={isNewListOpen}
        groups={groups}
        templates={templates}
        fixedGroupId={group.id}
        initialTemplateId={initialTemplateId}
        onClose={() => {
          setIsNewListOpen(false);
          setInitialTemplateId(null);
        }}
        onCreate={handleCreateTask}
      />

      <TemplateModal
        visible={isTemplateModalOpen}
        template={editingTemplate}
        catalogItems={catalogItems}
        isAdmin={Boolean(group.isAdmin)}
        onClose={() => setIsTemplateModalOpen(false)}
        onSave={handleSaveTemplate}
        onDelete={deleteTemplate}
      />

      <Modal
        visible={isMenuOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsMenuOpen(false)}
      >
        <Pressable
          style={styles.menuBackdrop}
          onPress={() => setIsMenuOpen(false)}
        >
          <View style={styles.menuCard}>
            <Text style={styles.menuHeader} numberOfLines={1}>
              {group.emoji} {group.name}
            </Text>

            {group.isAdmin && (
              <Pressable
                onPress={handleDeleteGroup}
                style={({ pressed }) => [
                  styles.menuItem,
                  !canDeleteGroup && styles.menuItemDisabled,
                  pressed && canDeleteGroup && styles.menuItemPressed,
                ]}
                accessibilityRole="button"
                accessibilityState={{ disabled: !canDeleteGroup }}
                accessibilityLabel="Delete group"
              >
                <Ionicons
                  name="trash-outline"
                  size={18}
                  color={canDeleteGroup ? Colors.danger : Colors.textMuted}
                />
                <View style={styles.menuItemTextBlock}>
                  <Text
                    style={[
                      styles.menuItemText,
                      canDeleteGroup
                        ? styles.menuItemTextDanger
                        : styles.menuItemTextDisabled,
                    ]}
                  >
                    Delete Group
                  </Text>
                  {!canDeleteGroup && (
                    <Text style={styles.menuItemHint}>
                      Default group cannot be deleted
                    </Text>
                  )}
                </View>
              </Pressable>
            )}

            <Pressable
              onPress={handleLeaveGroup}
              style={({ pressed }) => [
                styles.menuItem,
                !canLeaveGroup && styles.menuItemDisabled,
                pressed && canLeaveGroup && styles.menuItemPressed,
              ]}
              accessibilityRole="button"
              accessibilityState={{ disabled: !canLeaveGroup }}
              accessibilityLabel="Leave group"
            >
              <Ionicons
                name="exit-outline"
                size={18}
                color={canLeaveGroup ? Colors.danger : Colors.textMuted}
              />
              <View style={styles.menuItemTextBlock}>
                <Text
                  style={[
                    styles.menuItemText,
                    canLeaveGroup
                      ? styles.menuItemTextDanger
                      : styles.menuItemTextDisabled,
                  ]}
                >
                  Leave Group
                </Text>
                {!canLeaveGroup && (
                  <Text style={styles.menuItemHint}>
                    Admins cannot leave this group
                  </Text>
                )}
              </View>
            </Pressable>
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
};

export default GroupDetailScreen;

const styles = StyleSheet.create({
  screenWrap: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  headerBar: {
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 6,
    paddingRight: 8,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: Fonts.weight.bold,
    color: Colors.textPrimary,
    flexShrink: 1,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  iconButtonPressed: {
    backgroundColor: "rgba(0, 0, 0, 0.05)",
    transform: [{ scale: 0.95 }],
  },
  scrollContent: {
    paddingBottom: 32,
  },
  menuBackdrop: {
    flex: 1,
    backgroundColor: "rgba(11, 28, 48, 0.25)",
    justifyContent: "flex-start",
    alignItems: "flex-end",
    paddingTop: 64,
    paddingRight: 16,
  },
  menuCard: {
    width: 230,
    backgroundColor: Colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingVertical: 8,
    boxShadow: Colors.fabShadow,
    elevation: 6,
  },
  menuHeader: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textMuted,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  menuItemPressed: {
    backgroundColor: "rgba(255, 0, 0, 0.06)",
  },
  menuItemDisabled: {
    opacity: 0.7,
  },
  menuItemTextBlock: {
    flex: 1,
  },
  menuItemText: {
    fontSize: Fonts.size.sm,
    fontWeight: Fonts.weight.semibold,
  },
  menuItemTextDanger: {
    color: Colors.danger,
  },
  menuItemTextDisabled: {
    color: Colors.textMuted,
  },
  menuItemHint: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
  },
});
