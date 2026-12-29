import { Colors, Fonts } from "@/constants/GlobalColors";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

const MasterItemsSection = ({
  totalCount = 0,
  previewEmojis = ["🥛", "🍎", "🥚"],
  onManagePress,
}) => {
  const remainingCount = Math.max(0, totalCount - previewEmojis.length);

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Master Items</Text>

      <View style={styles.card}>
        <View style={styles.emojiStack}>
          {previewEmojis.map((emoji, index) => (
            <View
              key={`${emoji}-${index}`}
              style={[styles.emojiCircle, index > 0 && styles.overlap]}
            >
              <Text style={styles.emojiText}>{emoji}</Text>
            </View>
          ))}

          {remainingCount > 0 && (
            <View style={[styles.emojiCircle, styles.overlap, styles.countCircle]}>
              <Text style={styles.countCircleText}>+{remainingCount}</Text>
            </View>
          )}
        </View>

        <Text style={styles.cardTitle}>{totalCount} Master Items</Text>
        <Text style={styles.cardSubtitle}>
          Standardized items shared across all lists in this group.
        </Text>

        <Pressable
          onPress={onManagePress}
          style={({ pressed }) => [
            styles.manageButton,
            pressed && styles.manageButtonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Manage Master Items"
        >
          <Ionicons name="archive-outline" size={20} color={Colors.textInverse} />
          <Text style={styles.manageButtonText}>Manage Master Items</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default MasterItemsSection;

const styles = StyleSheet.create({
  section: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: Fonts.weight.bold,
    color: Colors.textPrimary,
    marginBottom: 14,
  },
  card: {
    backgroundColor: Colors.surface,
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    boxShadow: Colors.shadowCard,
    elevation: 2,
    alignItems: "center",
  },
  emojiStack: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  emojiCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.inputBackground,
    borderWidth: 2,
    borderColor: Colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  overlap: {
    marginLeft: -8,
  },
  emojiText: {
    fontSize: 18,
  },
  countCircle: {
    backgroundColor: Colors.primary,
  },
  countCircleText: {
    fontSize: 11,
    fontWeight: Fonts.weight.bold,
    color: Colors.textInverse,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textPrimary,
    textAlign: "center",
  },
  cardSubtitle: {
    fontSize: Fonts.size.sm,
    color: Colors.textSecondary,
    textAlign: "center",
    marginTop: 4,
    marginBottom: 16,
    lineHeight: 20,
  },
  manageButton: {
    width: "100%",
    backgroundColor: Colors.primary,
    paddingVertical: 15,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    boxShadow: Colors.shadowCard,
  },
  manageButtonPressed: {
    transform: [{ scale: 0.97 }],
    opacity: 0.94,
  },
  manageButtonText: {
    fontSize: Fonts.size.md,
    fontWeight: Fonts.weight.bold,
    color: Colors.textInverse,
  },
});
