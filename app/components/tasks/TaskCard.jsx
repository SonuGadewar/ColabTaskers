import { Colors, Fonts } from "@/constants/GlobalColors";
import { getCategoryMeta } from "@/constants/AppConstants";
import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

const DEFAULT_AVATAR = require("../../../assets/images/user.png");

const TaskCard = ({ task, group, onPress }) => {
  const category = getCategoryMeta(task.category);
  const totalItems = task.items?.length || 0;
  const completedItems =
    task.items?.filter((item) => item.completed).length || 0;
  const progress = totalItems > 0 ? completedItems / totalItems : 0;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      accessibilityRole="button"
      accessibilityLabel={`${task.title}, ${category.label}, ${completedItems} of ${totalItems} items completed`}
    >
      <View style={styles.badgeRow}>
        <View style={[styles.categoryBadge, { backgroundColor: category.bg }]}>
          <Ionicons name={category.icon} size={13} color={category.color} />
          <Text style={[styles.categoryText, { color: category.color }]}>
            {category.label}
          </Text>
        </View>

        <View style={styles.groupBadge}>
          <Text style={styles.groupBadgeText} numberOfLines={1}>
            {group?.emoji || "📝"} {group?.name || "Personal"}
          </Text>
        </View>
      </View>

      <Text style={styles.title} numberOfLines={2}>
        {task.title}
      </Text>

      <View style={styles.progressSection}>
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${Math.round(progress * 100)}%`,
                backgroundColor: category.color,
              },
            ]}
          />
        </View>
        <Text style={styles.progressText}>
          {totalItems === 0
            ? "No items yet"
            : `${completedItems}/${totalItems} done`}
        </Text>
      </View>

      <View style={styles.footerRow}>
        <View style={styles.creatorRow}>
          <Image
            source={task.creatorAvatar || DEFAULT_AVATAR}
            style={styles.avatar}
          />
          <Text style={styles.metaText} numberOfLines={1}>
            {task.createdBy || "Sonu"} · {task.updatedAt || "Just now"}
          </Text>
        </View>
        <Ionicons
          name="chevron-forward"
          size={18}
          color={Colors.textSecondary}
        />
      </View>
    </Pressable>
  );
};

export default TaskCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    boxShadow: Colors.shadowCard,
    elevation: 2,
  },
  cardPressed: {
    transform: [{ scale: 0.985 }],
    opacity: 0.95,
  },
  badgeRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 10,
  },
  categoryBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  categoryText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.semibold,
  },
  groupBadge: {
    maxWidth: "55%",
    backgroundColor: Colors.inputBackground,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  groupBadgeText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.medium,
    color: Colors.textSecondary,
  },
  title: {
    fontSize: Fonts.size.lg,
    fontWeight: Fonts.weight.bold,
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  progressSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
  },
  progressTrack: {
    flex: 1,
    height: 6,
    borderRadius: 9999,
    backgroundColor: Colors.inputBackground,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 9999,
  },
  progressText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textSecondary,
  },
  footerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  creatorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flex: 1,
    paddingRight: 8,
  },
  avatar: {
    width: 22,
    height: 22,
    borderRadius: 11,
  },
  metaText: {
    fontSize: Fonts.size.xs,
    color: Colors.textMuted,
  },
});
