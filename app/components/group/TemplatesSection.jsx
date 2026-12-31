import { Colors, Fonts } from "@/constants/GlobalColors";
import { getCategoryMeta } from "@/constants/AppConstants";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

const TemplatesSection = ({
  templates = [],
  isAdmin = true,
  onNewTemplatePress,
  onTemplatePress,
  onUseTemplatePress,
}) => {
  return (
    <View style={styles.section}>
      <View style={styles.headerRow}>
        <View style={styles.titleGroup}>
          <Text style={styles.sectionTitle}>Templates</Text>
          <View style={styles.countBadge}>
            <Text style={styles.countBadgeText}>{templates.length}</Text>
          </View>
        </View>

        {isAdmin && (
          <Pressable
            onPress={onNewTemplatePress}
            style={({ pressed }) => [
              styles.newButton,
              pressed && styles.buttonPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="New template"
          >
            <Ionicons name="add" size={16} color={Colors.primary} />
            <Text style={styles.newButtonText}>New Template</Text>
          </Pressable>
        )}
      </View>

      {templates.length === 0 ? (
        <View style={styles.emptyCard}>
          <Ionicons
            name="copy-outline"
            size={24}
            color={Colors.textMuted}
            style={styles.emptyIcon}
          />
          <Text style={styles.emptyText}>
            No templates yet.{" "}
            {isAdmin
              ? "Create reusable templates to pre-fill new tasks."
              : "Group admins can save reusable task templates here."}
          </Text>
        </View>
      ) : (
        <View style={styles.stack}>
          {templates.map((tpl) => {
            const category = getCategoryMeta(tpl.category);
            const itemCount = tpl.items?.length || 0;
            const previewNames = (tpl.items || [])
              .slice(0, 3)
              .map((item) => item.name)
              .join(", ");

            return (
              <Pressable
                key={tpl.id}
                onPress={() => onTemplatePress?.(tpl)}
                style={({ pressed }) => [
                  styles.card,
                  pressed && styles.cardPressed,
                ]}
                accessibilityRole="button"
                accessibilityLabel={`${tpl.title} template, ${itemCount} items`}
              >
                <View style={styles.topMetaRow}>
                  <View
                    style={[
                      styles.categoryBadge,
                      { backgroundColor: category.bg },
                    ]}
                  >
                    <Ionicons
                      name={category.icon}
                      size={12}
                      color={category.color}
                    />
                    <Text
                      style={[styles.categoryText, { color: category.color }]}
                    >
                      {category.label}
                    </Text>
                  </View>

                  <Text style={styles.itemCountText}>
                    {itemCount} {itemCount === 1 ? "item" : "items"}
                  </Text>
                </View>

                <Text style={styles.templateTitle} numberOfLines={1}>
                  {tpl.title}
                </Text>

                <Text style={styles.previewText} numberOfLines={1}>
                  {previewNames
                    ? `${previewNames}${itemCount > 3 ? "…" : ""}`
                    : "No items added yet"}
                </Text>

                <View style={styles.footerRow}>
                  <Text style={styles.manageHint}>
                    {isAdmin ? "Tap to edit" : "Tap to view"}
                  </Text>

                  {isAdmin && (
                    <Pressable
                      onPress={(e) => {
                        e.stopPropagation?.();
                        onUseTemplatePress?.(tpl);
                      }}
                      style={({ pressed }) => [
                        styles.useBtn,
                        pressed && styles.buttonPressed,
                      ]}
                      accessibilityRole="button"
                      accessibilityLabel={`Use ${tpl.title} template`}
                    >
                      <Ionicons
                        name="flash-outline"
                        size={13}
                        color={Colors.textInverse}
                      />
                      <Text style={styles.useBtnText}>Use Template</Text>
                    </Pressable>
                  )}
                </View>
              </Pressable>
            );
          })}
        </View>
      )}
    </View>
  );
};

export default TemplatesSection;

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
  titleGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: Fonts.weight.bold,
    color: Colors.textPrimary,
  },
  countBadge: {
    backgroundColor: Colors.badgeBackground,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 9999,
  },
  countBadgeText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.bold,
    color: Colors.badgeText,
  },
  newButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.primarySoft,
    borderWidth: 1,
    borderColor: Colors.primarySoftBorder,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 9999,
  },
  buttonPressed: {
    transform: [{ scale: 0.96 }],
  },
  newButtonText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.bold,
    color: Colors.primary,
  },
  emptyCard: {
    backgroundColor: Colors.surface,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    alignItems: "center",
  },
  emptyIcon: {
    marginBottom: 6,
  },
  emptyText: {
    fontSize: Fonts.size.sm,
    color: Colors.textSecondary,
    textAlign: "center",
  },
  stack: {
    gap: 10,
  },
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
  topMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  categoryBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 9999,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: Fonts.weight.semibold,
  },
  itemCountText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textSecondary,
  },
  templateTitle: {
    fontSize: Fonts.size.base,
    fontWeight: Fonts.weight.bold,
    color: Colors.textPrimary,
  },
  previewText: {
    fontSize: Fonts.size.xs,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  footerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  manageHint: {
    fontSize: 11,
    color: Colors.textMuted,
    fontWeight: Fonts.weight.medium,
  },
  useBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.primary,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 9999,
  },
  useBtnText: {
    fontSize: 11,
    fontWeight: Fonts.weight.bold,
    color: Colors.textInverse,
  },
});
