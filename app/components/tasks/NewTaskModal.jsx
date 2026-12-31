import { Colors, Fonts } from "@/constants/GlobalColors";
import { TASK_CATEGORIES } from "@/constants/AppConstants";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";

const NewTaskModal = ({
  visible,
  groups = [],
  templates = [],
  defaultCategory = "Shopping",
  fixedGroupId = null,
  initialTemplateId = null,
  onClose,
  onCreate,
}) => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(defaultCategory);
  const [groupId, setGroupId] = useState(fixedGroupId || "personal");
  const [selectedTemplateId, setSelectedTemplateId] =
    useState(initialTemplateId);
  const [allowMemberAdd, setAllowMemberAdd] = useState(true);
  const [allowMemberDelete, setAllowMemberDelete] = useState(true);

  useEffect(() => {
    if (!visible) return;
    const targetGroupId = fixedGroupId || "personal";
    const matchedTemplate = initialTemplateId
      ? templates.find(
          (tpl) =>
            tpl.id === initialTemplateId && tpl.groupId === targetGroupId
        )
      : null;

    setTitle(matchedTemplate ? matchedTemplate.title : "");
    setCategory(matchedTemplate ? matchedTemplate.category : defaultCategory);
    setGroupId(targetGroupId);
    setSelectedTemplateId(matchedTemplate ? matchedTemplate.id : null);
    setAllowMemberAdd(true);
    setAllowMemberDelete(true);
  }, [visible, defaultCategory, fixedGroupId, initialTemplateId, templates]);

  const activeGroupId = fixedGroupId || groupId;
  const selectedGroup = groups.find((grp) => grp.id === activeGroupId);
  const showAdminPermissions = Boolean(
    selectedGroup?.isAdmin && !selectedGroup?.isDefault
  );
  const groupTemplates = templates.filter(
    (tpl) => tpl.groupId === activeGroupId
  );
  const selectedTemplate = groupTemplates.find(
    (tpl) => tpl.id === selectedTemplateId
  );

  const handleSelectGroup = (nextGroupId) => {
    setGroupId(nextGroupId);
    if (selectedTemplateId) {
      const stillValid = templates.some(
        (tpl) => tpl.id === selectedTemplateId && tpl.groupId === nextGroupId
      );
      if (!stillValid) {
        setSelectedTemplateId(null);
      }
    }
  };

  const handleSelectTemplate = (tpl) => {
    if (!tpl || selectedTemplateId === tpl.id) {
      setSelectedTemplateId(null);
      return;
    }
    setSelectedTemplateId(tpl.id);
    setCategory(tpl.category);
    if (!title.trim()) {
      setTitle(tpl.title);
    }
  };

  const resetAndClose = () => {
    setTitle("");
    setCategory(defaultCategory);
    setGroupId(fixedGroupId || "personal");
    setSelectedTemplateId(null);
    setAllowMemberAdd(true);
    setAllowMemberDelete(true);
    onClose();
  };

  const handleSubmit = () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    onCreate({
      title: trimmed,
      category,
      groupId: activeGroupId,
      allowMemberAdd: showAdminPermissions ? allowMemberAdd : true,
      allowMemberDelete: showAdminPermissions ? allowMemberDelete : true,
      items: selectedTemplate ? selectedTemplate.items : [],
    });
    resetAndClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={resetAndClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.backdrop}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={resetAndClose} />
        <View style={styles.dialog}>
          <Text style={styles.title}>New Task</Text>
          <Text style={styles.subtitle}>
            Create an active shopping, packing, or memo list.
          </Text>

          <ScrollView
            showsVerticalScrollIndicator={false}
            style={styles.bodyScroll}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={styles.fieldLabel}>Task Name</Text>
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="e.g. Weekend Groceries"
              placeholderTextColor={Colors.textMuted}
              style={styles.input}
              autoFocus
              returnKeyType="done"
              onSubmitEditing={handleSubmit}
            />

            <Text style={styles.fieldLabel}>Category</Text>
            <View style={styles.chipRow}>
              {TASK_CATEGORIES.map((cat) => {
                const isSelected = category === cat.id;
                return (
                  <Pressable
                    key={cat.id}
                    onPress={() => setCategory(cat.id)}
                    style={[
                      styles.categoryChip,
                      isSelected && {
                        backgroundColor: cat.bg,
                        borderColor: cat.color,
                      },
                    ]}
                  >
                    <Ionicons
                      name={cat.icon}
                      size={15}
                      color={isSelected ? cat.color : Colors.textSecondary}
                    />
                    <Text
                      style={[
                        styles.categoryChipText,
                        isSelected && { color: cat.color },
                      ]}
                    >
                      {cat.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {!fixedGroupId && (
              <>
                <Text style={styles.fieldLabel}>Group</Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.groupChipsScroll}
                >
                  {groups.map((grp) => {
                    const isSelected = groupId === grp.id;
                    return (
                      <Pressable
                        key={grp.id}
                        onPress={() => handleSelectGroup(grp.id)}
                        style={[
                          styles.groupChip,
                          isSelected && styles.groupChipSelected,
                        ]}
                      >
                        <Text
                          style={[
                            styles.groupChipText,
                            isSelected && styles.groupChipTextSelected,
                          ]}
                        >
                          {grp.emoji} {grp.name}
                        </Text>
                      </Pressable>
                    );
                  })}
                </ScrollView>
              </>
            )}

            {groupTemplates.length > 0 && (
              <View style={styles.templateSection}>
                <Text style={styles.fieldLabel}>Template (Optional)</Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.groupChipsScroll}
                >
                  <Pressable
                    onPress={() => setSelectedTemplateId(null)}
                    style={[
                      styles.groupChip,
                      !selectedTemplateId && styles.groupChipSelected,
                    ]}
                  >
                    <Text
                      style={[
                        styles.groupChipText,
                        !selectedTemplateId && styles.groupChipTextSelected,
                      ]}
                    >
                      Blank Task
                    </Text>
                  </Pressable>

                  {groupTemplates.map((tpl) => {
                    const isSelected = selectedTemplateId === tpl.id;
                    return (
                      <Pressable
                        key={tpl.id}
                        onPress={() => handleSelectTemplate(tpl)}
                        style={[
                          styles.groupChip,
                          isSelected && styles.groupChipSelected,
                        ]}
                      >
                        <Text
                          style={[
                            styles.groupChipText,
                            isSelected && styles.groupChipTextSelected,
                          ]}
                        >
                          {tpl.title} ({tpl.items?.length || 0})
                        </Text>
                      </Pressable>
                    );
                  })}
                </ScrollView>

                {selectedTemplate && (
                  <Text style={styles.templateHint}>
                    {selectedTemplate.items?.length || 0} items from{" "}
                    {selectedTemplate.title} will be added.
                  </Text>
                )}
              </View>
            )}

            {showAdminPermissions && (
              <View style={styles.permissionsSection}>
                <Text style={styles.fieldLabel}>Member Permissions</Text>
                <View style={styles.permissionsCard}>
                  <View style={styles.permissionRow}>
                    <View style={styles.permissionTextWrap}>
                      <Text style={styles.permissionTitle}>Add items</Text>
                      <Text style={styles.permissionHint}>
                        Non-admin members can add new items
                      </Text>
                    </View>
                    <Switch
                      value={allowMemberAdd}
                      onValueChange={setAllowMemberAdd}
                      trackColor={{
                        false: Colors.border,
                        true: Colors.primary,
                      }}
                      thumbColor={Colors.surface}
                    />
                  </View>

                  <View style={styles.permissionDivider} />

                  <View style={styles.permissionRow}>
                    <View style={styles.permissionTextWrap}>
                      <Text style={styles.permissionTitle}>Delete items</Text>
                      <Text style={styles.permissionHint}>
                        Non-admin members can remove items
                      </Text>
                    </View>
                    <Switch
                      value={allowMemberDelete}
                      onValueChange={setAllowMemberDelete}
                      trackColor={{
                        false: Colors.border,
                        true: Colors.primary,
                      }}
                      thumbColor={Colors.surface}
                    />
                  </View>
                </View>
              </View>
            )}
          </ScrollView>

          <View style={styles.actions}>
            <Pressable onPress={resetAndClose} style={styles.cancelBtn}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </Pressable>
            <Pressable
              onPress={handleSubmit}
              disabled={!title.trim()}
              style={[
                styles.createBtn,
                !title.trim() && styles.createBtnDisabled,
              ]}
            >
              <Text style={styles.createBtnText}>Create Task</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default NewTaskModal;

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(11, 28, 48, 0.4)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  dialog: {
    width: "100%",
    maxWidth: 400,
    maxHeight: "86%",
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    boxShadow: Colors.fabShadow,
  },
  bodyScroll: {
    flexGrow: 0,
  },
  title: {
    fontSize: Fonts.size.lg,
    fontWeight: Fonts.weight.bold,
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: Fonts.size.sm,
    color: Colors.textSecondary,
    marginTop: 4,
    marginBottom: 16,
  },
  fieldLabel: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textSecondary,
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    backgroundColor: Colors.inputBackground,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: Fonts.size.base,
    color: Colors.textPrimary,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipRow: {
    flexDirection: "row",
    gap: 8,
  },
  categoryChip: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    paddingVertical: 9,
    borderRadius: 10,
    backgroundColor: Colors.inputBackground,
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  categoryChipText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textSecondary,
  },
  groupChipsScroll: {
    gap: 8,
    paddingVertical: 2,
  },
  groupChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 9999,
    backgroundColor: Colors.inputBackground,
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  groupChipSelected: {
    backgroundColor: Colors.primarySoft,
    borderColor: Colors.primary,
  },
  groupChipText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textSecondary,
  },
  groupChipTextSelected: {
    color: Colors.primary,
  },
  templateSection: {
    marginTop: 2,
  },
  templateHint: {
    marginTop: 6,
    fontSize: 11,
    color: Colors.primary,
    fontWeight: Fonts.weight.medium,
  },
  permissionsSection: {
    marginTop: 4,
  },
  permissionsCard: {
    backgroundColor: Colors.inputBackground,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  permissionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 6,
    gap: 10,
  },
  permissionTextWrap: {
    flex: 1,
  },
  permissionTitle: {
    fontSize: Fonts.size.sm,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textPrimary,
  },
  permissionHint: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  permissionDivider: {
    height: 1,
    backgroundColor: Colors.border,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 22,
  },
  cancelBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: Colors.inputBackground,
  },
  cancelBtnText: {
    fontSize: Fonts.size.sm,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textSecondary,
  },
  createBtn: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: Colors.primary,
  },
  createBtnDisabled: {
    opacity: 0.5,
  },
  createBtnText: {
    fontSize: Fonts.size.sm,
    fontWeight: Fonts.weight.bold,
    color: Colors.textInverse,
  },
});
