import { Colors, Fonts } from "@/constants/GlobalColors";
import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

const DEFAULT_AVATAR = require("../../../assets/images/user.png");

const ShoppingListsSection = ({ lists = [], onNewListPress, onListPress }) => {
  return (
    <View style={styles.section}>
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>Shopping Lists</Text>
        <Pressable
          onPress={onNewListPress}
          style={({ pressed }) => [
            styles.newListButton,
            pressed && styles.buttonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="New shopping list"
        >
          <Ionicons name="add" size={18} color={Colors.textInverse} />
          <Text style={styles.newListText}>New List</Text>
        </Pressable>
      </View>

      {lists.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyText}>
            No shopping lists yet. Tap New List to start one.
          </Text>
        </View>
      ) : (
        <View style={styles.listStack}>
          {lists.map((item) => (
            <Pressable
              key={item.id}
              onPress={() => onListPress?.(item)}
              style={({ pressed }) => [
                styles.listCard,
                pressed && styles.listCardPressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel={`${item.title}, ${item.itemCount} items`}
            >
              <View style={styles.cardTopRow}>
                <View style={styles.cardTitleBlock}>
                  <Text style={styles.listTitle}>{item.title}</Text>
                  <View style={styles.itemCountRow}>
                    <Ionicons
                      name="list-outline"
                      size={16}
                      color={Colors.textSecondary}
                    />
                    <Text style={styles.itemCountText}>
                      {item.itemCount} {item.itemCount === 1 ? "item" : "items"}
                    </Text>
                  </View>
                </View>

                <View style={styles.statusBadge}>
                  <Text style={styles.statusBadgeText}>
                    {item.status || "Active"}
                  </Text>
                </View>
              </View>

              <View style={styles.cardFooter}>
                <View style={styles.creatorRow}>
                  <Image
                    source={item.creatorAvatar || DEFAULT_AVATAR}
                    style={styles.creatorAvatar}
                  />
                  <Text style={styles.creatorText}>
                    Created by {item.createdBy || "Sonu"}
                  </Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={Colors.textSecondary}
                />
              </View>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
};

export default ShoppingListsSection;

const styles = StyleSheet.create({
  section: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: Fonts.weight.bold,
    color: Colors.textPrimary,
  },
  newListButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 9999,
    boxShadow: Colors.shadowCard,
  },
  buttonPressed: {
    transform: [{ scale: 0.95 }],
  },
  newListText: {
    fontSize: Fonts.size.sm,
    fontWeight: Fonts.weight.bold,
    color: Colors.textInverse,
  },
  listStack: {
    gap: 12,
  },
  listCard: {
    backgroundColor: Colors.surface,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    boxShadow: Colors.shadowCard,
    elevation: 2,
  },
  listCardPressed: {
    transform: [{ scale: 0.985 }],
    opacity: 0.95,
  },
  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  cardTitleBlock: {
    flex: 1,
    paddingRight: 10,
  },
  listTitle: {
    fontSize: 19,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textPrimary,
    lineHeight: 26,
  },
  itemCountRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 4,
  },
  itemCountText: {
    fontSize: Fonts.size.sm,
    color: Colors.textSecondary,
  },
  statusBadge: {
    backgroundColor: Colors.primarySoft,
    borderWidth: 1,
    borderColor: Colors.primarySoftBorder,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  statusBadgeText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.bold,
    color: Colors.primary,
  },
  cardFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: Colors.cardBorder,
  },
  creatorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  creatorAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  creatorText: {
    fontSize: Fonts.size.xs,
    color: Colors.textSecondary,
  },
  emptyCard: {
    backgroundColor: Colors.surface,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    alignItems: "center",
  },
  emptyText: {
    fontSize: Fonts.size.sm,
    color: Colors.textSecondary,
    textAlign: "center",
  },
});
