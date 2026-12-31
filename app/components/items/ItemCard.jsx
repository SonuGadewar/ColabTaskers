import { Colors, Fonts } from "@/constants/GlobalColors";
import { getItemCategoryMeta } from "@/constants/AppConstants";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

const ItemCard = ({ item, onEdit, onDelete }) => {
  const category = getItemCategoryMeta(item.category);

  return (
    <View style={styles.card}>
      <View style={styles.leftRow}>
        <View style={[styles.iconBox, { backgroundColor: category.bg }]}>
          <Ionicons name={category.icon} size={22} color={category.color} />
        </View>

        <View style={styles.infoBlock}>
          <Text style={styles.itemName} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={styles.itemMeta} numberOfLines={1}>
            {item.category} · {item.unit || "pcs"}
          </Text>
        </View>
      </View>

      <View style={styles.actionsRow}>
        <Pressable
          onPress={() => onEdit?.(item)}
          style={({ pressed }) => [
            styles.actionBtn,
            pressed && styles.actionBtnPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel={`Edit ${item.name}`}
        >
          <Ionicons
            name="pencil-outline"
            size={18}
            color={Colors.textSecondary}
          />
        </Pressable>

        <Pressable
          onPress={() => onDelete?.(item)}
          style={({ pressed }) => [
            styles.actionBtn,
            pressed && styles.deleteBtnPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel={`Delete ${item.name}`}
        >
          <Ionicons name="trash-outline" size={18} color={Colors.textMuted} />
        </Pressable>
      </View>
    </View>
  );
};

export default ItemCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: Colors.surface,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    boxShadow: Colors.shadowCard,
    elevation: 2,
  },
  leftRow: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingRight: 8,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  infoBlock: {
    flex: 1,
  },
  itemName: {
    fontSize: Fonts.size.base,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textPrimary,
    lineHeight: 22,
  },
  itemMeta: {
    fontSize: Fonts.size.sm,
    fontWeight: Fonts.weight.regular,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  actionBtn: {
    padding: 8,
    borderRadius: 9999,
  },
  actionBtnPressed: {
    backgroundColor: Colors.inputBackground,
  },
  deleteBtnPressed: {
    backgroundColor: "rgba(255, 0, 0, 0.08)",
  },
});
