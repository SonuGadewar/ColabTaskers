import { Colors, Fonts } from "@/constants/GlobalColors";
import { ITEM_UNIT_OPTIONS } from "@/constants/AppConstants";
import { CURRENT_USER } from "@/constants/mockGroups";
import { useEffect, useState } from "react";
import {
  Image,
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

const EditTaskItemModal = ({
  visible,
  item = null,
  members = [],
  isCollaborativeGroup = false,
  onClose,
  onSave,
}) => {
  const [name, setName] = useState("");
  const [qty, setQty] = useState("");
  const [unit, setUnit] = useState("");
  const [assigneeId, setAssigneeId] = useState(null);

  useEffect(() => {
    if (!visible || !item) return;
    setName(item.name || "");
    setQty(item.quantity || "");
    setUnit(item.unit || "");
    setAssigneeId(item.assignedTo?.id || null);
  }, [visible, item]);

  const handleSubmit = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const member = members.find((m) => m.id === assigneeId);

    onSave({
      name: trimmed,
      quantity: qty.trim(),
      unit,
      assignedTo: member
        ? { id: member.id, name: member.name, avatar: member.avatar }
        : null,
    });
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.backdrop}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <View style={styles.dialog}>
          <Text style={styles.title}>Edit Item</Text>
          <Text style={styles.subtitle}>
            Update item details, quantity, or assigned group member.
          </Text>

          <Text style={styles.fieldLabel}>Item Name</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Item name..."
            placeholderTextColor={Colors.textMuted}
            style={styles.input}
            autoFocus
            returnKeyType="next"
          />

          <Text style={styles.fieldLabel}>Quantity & Unit</Text>
          <TextInput
            value={qty}
            onChangeText={setQty}
            placeholder="e.g. 2"
            placeholderTextColor={Colors.textMuted}
            style={styles.input}
            returnKeyType="done"
            onSubmitEditing={handleSubmit}
          />

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsScroll}
          >
            {ITEM_UNIT_OPTIONS.map((opt) => {
              const isSelected = unit === opt;
              return (
                <Pressable
                  key={opt}
                  onPress={() => setUnit(isSelected ? "" : opt)}
                  style={[styles.chip, isSelected && styles.chipSelected]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      isSelected && styles.chipTextSelected,
                    ]}
                  >
                    {opt}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {isCollaborativeGroup && (
            <>
              <Text style={styles.fieldLabel}>Assign to</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.chipsScroll}
              >
                <Pressable
                  onPress={() => setAssigneeId(null)}
                  style={[
                    styles.chip,
                    assigneeId === null && styles.chipSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      assigneeId === null && styles.chipTextSelected,
                    ]}
                  >
                    Anyone
                  </Text>
                </Pressable>

                {members.map((member) => {
                  const isSelected = assigneeId === member.id;
                  const isMe = member.id === CURRENT_USER.id;
                  return (
                    <Pressable
                      key={member.id}
                      onPress={() =>
                        setAssigneeId(isSelected ? null : member.id)
                      }
                      style={[
                        styles.assigneeChip,
                        isSelected && styles.chipSelected,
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
                          styles.chipText,
                          isSelected && styles.chipTextSelected,
                        ]}
                      >
                        {isMe ? `Me (${member.name})` : member.name}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </>
          )}

          <View style={styles.actions}>
            <Pressable onPress={onClose} style={styles.cancelBtn}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </Pressable>
            <Pressable
              onPress={handleSubmit}
              disabled={!name.trim()}
              style={[
                styles.saveBtn,
                !name.trim() && styles.saveBtnDisabled,
              ]}
            >
              <Text style={styles.saveBtnText}>Save</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default EditTaskItemModal;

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
    marginBottom: 8,
  },
  fieldLabel: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textSecondary,
    marginBottom: 6,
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
  chipsScroll: {
    gap: 6,
    paddingTop: 8,
    paddingBottom: 2,
    alignItems: "center",
  },
  chip: {
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 9999,
    backgroundColor: Colors.inputBackground,
    borderWidth: 1,
    borderColor: Colors.border,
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
  assigneeAvatar: {
    width: 18,
    height: 18,
    borderRadius: 9,
  },
  chipSelected: {
    backgroundColor: Colors.primarySoft,
    borderColor: Colors.primary,
  },
  chipText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.medium,
    color: Colors.textSecondary,
    includeFontPadding: false,
  },
  chipTextSelected: {
    color: Colors.primary,
    fontWeight: Fonts.weight.semibold,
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
  saveBtn: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: Colors.primary,
  },
  saveBtnDisabled: {
    opacity: 0.5,
  },
  saveBtnText: {
    fontSize: Fonts.size.sm,
    fontWeight: Fonts.weight.bold,
    color: Colors.textInverse,
  },
});
