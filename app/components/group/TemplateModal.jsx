import ItemSuggestionsList from "@/app/components/items/ItemSuggestionsList";
import { Colors, Fonts } from "@/constants/GlobalColors";
import {
  formatQuantityUnit,
  getCategoryMeta,
  ITEM_UNIT_OPTIONS,
  TASK_CATEGORIES,
} from "@/constants/AppConstants";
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

const TemplateModal = ({
  visible,
  template = null,
  catalogItems = [],
  isAdmin = true,
  onClose,
  onSave,
  onDelete,
}) => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Shopping");
  const [items, setItems] = useState([]);
  const [itemName, setItemName] = useState("");
  const [itemQty, setItemQty] = useState("");
  const [itemUnit, setItemUnit] = useState("");

  useEffect(() => {
    if (!visible) return;
    if (template) {
      setTitle(template.title || "");
      setCategory(template.category || "Shopping");
      setItems(template.items || []);
    } else {
      setTitle("");
      setCategory("Shopping");
      setItems([]);
    }
    setItemName("");
    setItemQty("");
    setItemUnit("");
  }, [visible, template]);

  const handleSelectSuggestion = (catalogItem) => {
    setItemName(catalogItem.name);
    if (catalogItem.unit) {
      setItemUnit(catalogItem.unit);
    }
  };

  const handleAddItem = () => {
    const trimmed = itemName.trim();
    if (!trimmed) return;

    setItems((prev) => [
      ...prev,
      {
        id: `ti-${Date.now()}-${prev.length}`,
        name: trimmed,
        quantity: itemQty.trim(),
        unit: itemUnit,
      },
    ]);
    setItemName("");
    setItemQty("");
    setItemUnit("");
  };

  const handleRemoveItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSubmit = () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    onSave({
      title: trimmed,
      category,
      items,
    });
    onClose();
  };

  const isEditing = Boolean(template);
  const readOnly = !isAdmin;
  const activeCatMeta = getCategoryMeta(category);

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
          <View style={styles.headerRow}>
            <Text style={styles.title}>
              {readOnly
                ? template?.title || "Template"
                : isEditing
                  ? "Edit Template"
                  : "New Template"}
            </Text>
            {isEditing && !readOnly && (
              <Pressable
                onPress={() => {
                  onDelete?.(template.id);
                  onClose();
                }}
                style={styles.deleteIconBtn}
                accessibilityRole="button"
                accessibilityLabel="Delete template"
              >
                <Ionicons name="trash-outline" size={18} color={Colors.danger} />
              </Pressable>
            )}
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            style={styles.bodyScroll}
            keyboardShouldPersistTaps="handled"
          >
            {readOnly ? (
              <View
                style={[
                  styles.readOnlyCatPill,
                  { backgroundColor: activeCatMeta.bg },
                ]}
              >
                <Ionicons
                  name={activeCatMeta.icon}
                  size={14}
                  color={activeCatMeta.color}
                />
                <Text
                  style={[
                    styles.readOnlyCatText,
                    { color: activeCatMeta.color },
                  ]}
                >
                  {activeCatMeta.label}
                </Text>
              </View>
            ) : (
              <>
                <Text style={styles.fieldLabel}>Template Name</Text>
                <TextInput
                  value={title}
                  onChangeText={setTitle}
                  placeholder="e.g. Weekly Essentials"
                  placeholderTextColor={Colors.textMuted}
                  style={styles.input}
                  autoFocus={!isEditing}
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
                          size={14}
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

                <Text style={styles.fieldLabel}>Add Template Items</Text>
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
                    style={[
                      styles.addBtn,
                      !itemName.trim() && styles.addBtnDisabled,
                    ]}
                    accessibilityRole="button"
                    accessibilityLabel="Add item to template"
                  >
                    <Ionicons
                      name="add"
                      size={20}
                      color={Colors.textInverse}
                    />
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
              </>
            )}

            <Text style={styles.fieldLabel}>
              Items ({items.length})
            </Text>
            {items.length === 0 ? (
              <Text style={styles.emptyItems}>
                No items in this template yet.
              </Text>
            ) : (
              <View style={styles.itemsList}>
                {items.map((item) => {
                  const qtyDisplay = formatQuantityUnit(
                    item.quantity,
                    item.unit
                  );
                  return (
                    <View key={item.id} style={styles.itemRow}>
                      <View style={styles.itemInfo}>
                        <Text style={styles.itemName}>{item.name}</Text>
                        {Boolean(qtyDisplay) && (
                          <Text style={styles.itemQty}>{qtyDisplay}</Text>
                        )}
                      </View>
                      {!readOnly && (
                        <Pressable
                          onPress={() => handleRemoveItem(item.id)}
                          style={styles.removeBtn}
                          accessibilityRole="button"
                          accessibilityLabel={`Remove ${item.name}`}
                        >
                          <Ionicons
                            name="close-circle-outline"
                            size={18}
                            color={Colors.textMuted}
                          />
                        </Pressable>
                      )}
                    </View>
                  );
                })}
              </View>
            )}
          </ScrollView>

          <View style={styles.actions}>
            <Pressable onPress={onClose} style={styles.cancelBtn}>
              <Text style={styles.cancelBtnText}>
                {readOnly ? "Close" : "Cancel"}
              </Text>
            </Pressable>
            {!readOnly && (
              <Pressable
                onPress={handleSubmit}
                disabled={!title.trim()}
                style={[
                  styles.saveBtn,
                  !title.trim() && styles.saveBtnDisabled,
                ]}
              >
                <Text style={styles.saveBtnText}>
                  {isEditing ? "Save Template" : "Create Template"}
                </Text>
              </Pressable>
            )}
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default TemplateModal;

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(11, 28, 48, 0.4)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 18,
  },
  dialog: {
    width: "100%",
    maxWidth: 420,
    maxHeight: "84%",
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    boxShadow: Colors.fabShadow,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  title: {
    flex: 1,
    fontSize: Fonts.size.lg,
    fontWeight: Fonts.weight.bold,
    color: Colors.textPrimary,
  },
  deleteIconBtn: {
    padding: 6,
    borderRadius: 9999,
  },
  bodyScroll: {
    flexGrow: 0,
  },
  readOnlyCatPill: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
    marginTop: 6,
  },
  readOnlyCatText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.semibold,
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
    fontSize: Fonts.size.sm,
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
    gap: 4,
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
  addItemRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  nameInput: {
    flex: 1,
  },
  qtyInput: {
    width: 68,
  },
  addBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  addBtnDisabled: {
    opacity: 0.45,
  },
  unitChipsScroll: {
    gap: 6,
    paddingTop: 8,
    paddingBottom: 2,
  },
  unitChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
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
  emptyItems: {
    fontSize: Fonts.size.xs,
    color: Colors.textMuted,
    paddingVertical: 8,
  },
  itemsList: {
    gap: 6,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: Colors.inputBackground,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  itemInfo: {
    flex: 1,
    paddingRight: 8,
  },
  itemName: {
    fontSize: Fonts.size.sm,
    fontWeight: Fonts.weight.medium,
    color: Colors.textPrimary,
  },
  itemQty: {
    fontSize: Fonts.size.xs,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  removeBtn: {
    padding: 4,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 18,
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
