import { Colors, Fonts } from "@/constants/GlobalColors";
import { GROUP_EMOJI_OPTIONS } from "@/constants/AppConstants";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const CreateGroupModal = ({ visible, onClose, onCreate }) => {
  const [name, setName] = useState("");
  const [selectedEmoji, setSelectedEmoji] = useState(GROUP_EMOJI_OPTIONS[0]);

  const handleClose = () => {
    setName("");
    setSelectedEmoji(GROUP_EMOJI_OPTIONS[0]);
    onClose();
  };

  const handleSubmit = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    onCreate({ name: trimmed, emoji: selectedEmoji });
    setName("");
    setSelectedEmoji(GROUP_EMOJI_OPTIONS[0]);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.backdrop}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={handleClose} />
        <View style={styles.dialog}>
          <Text style={styles.title}>New Group</Text>
          <Text style={styles.subtitle}>
            Start a shared grocery or task list with others.
          </Text>

          <Text style={styles.fieldLabel}>Icon</Text>
          <View style={styles.emojiRow}>
            {GROUP_EMOJI_OPTIONS.map((emoji) => {
              const isSelected = emoji === selectedEmoji;
              return (
                <Pressable
                  key={emoji}
                  onPress={() => setSelectedEmoji(emoji)}
                  style={[
                    styles.emojiChip,
                    isSelected && styles.emojiChipSelected,
                  ]}
                >
                  <Text style={styles.emojiText}>{emoji}</Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.fieldLabel}>Group Name</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="e.g. Weekend BBQ"
            placeholderTextColor={Colors.textMuted}
            style={styles.input}
            autoFocus
            returnKeyType="done"
            onSubmitEditing={handleSubmit}
          />

          <View style={styles.actions}>
            <Pressable onPress={handleClose} style={styles.cancelBtn}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </Pressable>
            <Pressable
              onPress={handleSubmit}
              disabled={!name.trim()}
              style={[
                styles.createBtn,
                !name.trim() && styles.createBtnDisabled,
              ]}
            >
              <Text style={styles.createBtnText}>Create</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default CreateGroupModal;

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
    maxWidth: 380,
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
  },
  emojiRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  emojiChip: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Colors.inputBackground,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "transparent",
  },
  emojiChipSelected: {
    backgroundColor: Colors.badgeBackground,
    borderColor: Colors.primary,
  },
  emojiText: {
    fontSize: 20,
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
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 20,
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
    fontWeight: Fonts.weight.semibold,
    color: Colors.textInverse,
  },
});
