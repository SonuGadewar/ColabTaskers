import { Colors, Fonts } from "@/constants/GlobalColors";
import { getItemCategoryMeta } from "@/constants/AppConstants";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

const ItemSuggestionsList = ({
  query = "",
  catalogItems = [],
  onSelect,
  maxItems = 4,
}) => {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return null;

  const matches = catalogItems
    .filter((item) => {
      const nameLower = item.name.toLowerCase();
      // Hide dropdown once the user has already picked or typed the exact name.
      if (nameLower === trimmed) return false;
      return (
        nameLower.includes(trimmed) ||
        item.category.toLowerCase().includes(trimmed)
      );
    })
    .slice(0, maxItems);

  if (matches.length === 0) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>From Saved Items</Text>
      {matches.map((item, idx) => {
        const cat = getItemCategoryMeta(item.category);
        return (
          <Pressable
            key={item.id}
            onPress={() => onSelect?.(item)}
            style={({ pressed }) => [
              styles.row,
              idx < matches.length - 1 && styles.rowBorder,
              pressed && styles.rowPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel={`Use ${item.name}, ${item.unit || "pcs"}`}
          >
            <View style={[styles.iconBox, { backgroundColor: cat.bg }]}>
              <Ionicons name={cat.icon} size={14} color={cat.color} />
            </View>
            <View style={styles.textBlock}>
              <Text style={styles.itemName} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={styles.itemMeta} numberOfLines={1}>
                {item.category} · {item.unit || "pcs"}
              </Text>
            </View>
            <Ionicons
              name="arrow-up-outline"
              size={15}
              color={Colors.primary}
              style={styles.fillIcon}
            />
          </Pressable>
        );
      })}
    </View>
  );
};

export default ItemSuggestionsList;

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
    backgroundColor: Colors.inputBackground,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingVertical: 4,
  },
  label: {
    fontSize: 10,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.6,
    paddingHorizontal: 10,
    paddingTop: 4,
    paddingBottom: 2,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  rowPressed: {
    backgroundColor: Colors.primarySoft,
  },
  iconBox: {
    width: 28,
    height: 28,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
  },
  textBlock: {
    flex: 1,
  },
  itemName: {
    fontSize: Fonts.size.sm,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textPrimary,
  },
  itemMeta: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  fillIcon: {
    transform: [{ rotate: "-45deg" }],
  },
});
