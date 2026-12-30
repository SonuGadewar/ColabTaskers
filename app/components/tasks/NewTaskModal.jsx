import { Colors, Fonts } from "@/constants/GlobalColors";
import { TASK_CATEGORIES } from "@/constants/mockGroups";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const NewTaskModal = ({
  visible,
  groups = [],
  defaultCategory = "Shopping",
  fixedGroupId = null,
  onClose,
  onCreate,
}) => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(defaultCategory);
  const [groupId, setGroupId] = useState(fixedGroupId || "personal");

  useEffect(() => {
    if (visible) {
      setCategory(defaultCategory);
      setGroupId(fixedGroupId || "personal");
    }
  }, [visible, defaultCategory, fixedGroupId]);

  const resetAndClose = () => {
    setTitle("");
    setCategory(defaultCategory);
    setGroupId(fixedGroupId || "personal");
    onClose();
  };

  const handleSubmit = () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    onCreate({
      title: trimmed,
      category,
      groupId: fixedGroupId || groupId,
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
                      onPress={() => setGroupId(grp.id)}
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
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    boxShadow: Colors.fabShadow,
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
