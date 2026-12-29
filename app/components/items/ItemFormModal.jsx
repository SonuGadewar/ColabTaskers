import { Colors, Fonts } from "@/constants/GlobalColors";
import {
  ITEM_CATEGORIES,
  QUANTITY_TYPE_PRESETS,
} from "@/constants/mockGroups";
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

const ItemFormModal = ({
  visible,
  editingItem = null,
  defaultCategory = "Dairy",
  onClose,
  onSave,
}) => {
  const [name, setName] = useState("");
  const [quantityType, setQuantityType] = useState("1 pc");
  const [category, setCategory] = useState(defaultCategory);

  useEffect(() => {
    if (!visible) return;
    if (editingItem) {
      setName(editingItem.name || "");
      setQuantityType(editingItem.quantityType || "1 pc");
      setCategory(editingItem.category || defaultCategory);
    } else {
      setName("");
      setQuantityType("1 pc");
      setCategory(defaultCategory);
    }
  }, [visible, editingItem, defaultCategory]);

  const handleSubmit = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    onSave({
      name: trimmed,
      quantityType: quantityType.trim() || "1 pc",
      category,
    });
    onClose();
  };

  const isEditing = Boolean(editingItem);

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
          <Text style={styles.title}>
            {isEditing ? "Edit Item" : "Add New Item"}
          </Text>
          <Text style={styles.subtitle}>
            Save item details so you can quickly add them to any task.
          </Text>

          <Text style={styles.fieldLabel}>Item Name</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="e.g. Organic Large Eggs"
            placeholderTextColor={Colors.textMuted}
            style={styles.input}
            autoFocus
            returnKeyType="next"
          />

          <Text style={styles.fieldLabel}>Quantity Type</Text>
          <TextInput
            value={quantityType}
            onChangeText={setQuantityType}
            placeholder="e.g. 12pk, 1 kg, Per lb"
            placeholderTextColor={Colors.textMuted}
            style={styles.input}
            returnKeyType="done"
            onSubmitEditing={handleSubmit}
          />

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.presetsScroll}
          >
            {QUANTITY_TYPE_PRESETS.map((preset) => {
              const isSelected = quantityType.trim() === preset;
              return (
                <Pressable
                  key={preset}
                  onPress={() => setQuantityType(preset)}
                  style={[
                    styles.presetChip,
                    isSelected && styles.presetChipSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.presetChipText,
                      isSelected && styles.presetChipTextSelected,
                    ]}
                  >
                    {preset}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <Text style={styles.fieldLabel}>Category</Text>
          <View style={styles.categoryGrid}>
            {ITEM_CATEGORIES.map((cat) => {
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
              <Text style={styles.saveBtnText}>
                {isEditing ? "Save Changes" : "Add Item"}
              </Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default ItemFormModal;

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
    marginBottom: 12,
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
  presetsScroll: {
    gap: 6,
    paddingTop: 8,
    paddingBottom: 2,
  },
  presetChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 9999,
    backgroundColor: Colors.inputBackground,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  presetChipSelected: {
    backgroundColor: Colors.primarySoft,
    borderColor: Colors.primary,
  },
  presetChipText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.medium,
    color: Colors.textSecondary,
  },
  presetChipTextSelected: {
    color: Colors.primary,
    fontWeight: Fonts.weight.semibold,
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  categoryChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 8,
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
