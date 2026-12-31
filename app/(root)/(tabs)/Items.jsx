import ItemCard from "@/app/components/items/ItemCard";
import ItemFormModal from "@/app/components/items/ItemFormModal";
import { Colors, Fonts } from "@/constants/GlobalColors";
import { ITEM_CATEGORIES } from "@/constants/AppConstants";
import { useTasks } from "@/context/TasksContext";
import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const CATEGORY_FILTERS = ["All", ...ITEM_CATEGORIES.map((cat) => cat.id)];

const Items = () => {
  const {
    catalogItems,
    addCatalogItem,
    updateCatalogItem,
    deleteCatalogItem,
  } = useTasks();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return catalogItems.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        (item.unit || "").toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [catalogItems, selectedCategory, searchQuery]);

  const handleOpenAdd = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleSaveItem = (payload) => {
    if (editingItem) {
      updateCatalogItem(editingItem.id, payload);
    } else {
      addCatalogItem(payload);
    }
  };

  const handleDeleteItem = (item) => {
    Alert.alert(
      "Delete Item",
      `Remove "${item.name}" from your saved items?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => deleteCatalogItem(item.id),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.screenWrap} edges={["top"]}>
      {/* Top App Bar */}
      <View style={styles.headerBar}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerTitle}>Items</Text>
          <View style={styles.countBadge}>
            <Text style={styles.countBadgeText}>{catalogItems.length}</Text>
          </View>
        </View>

        <Pressable
          onPress={handleOpenAdd}
          style={({ pressed }) => [
            styles.headerActionBtn,
            pressed && styles.pressedScale,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Add new item"
        >
          <Ionicons name="add" size={20} color={Colors.primary} />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Search Input */}
        <View style={styles.searchWrap}>
          <Ionicons
            name="search-outline"
            size={20}
            color={Colors.textMuted}
            style={styles.searchIcon}
          />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search items..."
            placeholderTextColor={Colors.textMuted}
            style={styles.searchInput}
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <Pressable
              onPress={() => setSearchQuery("")}
              style={styles.clearBtn}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
            >
              <Ionicons
                name="close-circle"
                size={18}
                color={Colors.textMuted}
              />
            </Pressable>
          )}
        </View>

        {/* Category Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.chipsScroll}
          contentContainerStyle={styles.chipsContent}
        >
          {CATEGORY_FILTERS.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <Pressable
                key={cat}
                onPress={() => setSelectedCategory(cat)}
                style={({ pressed }) => [
                  styles.chip,
                  isSelected && styles.chipActive,
                  pressed && styles.pressedScale,
                ]}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
              >
                <Text
                  style={[
                    styles.chipText,
                    isSelected && styles.chipTextActive,
                  ]}
                >
                  {cat}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Section Heading */}
        <Text style={styles.sectionCaps}>
          {searchQuery.trim() || selectedCategory !== "All"
            ? `Matching Items (${filteredItems.length})`
            : "Commonly Used"}
        </Text>

        {/* Item Cards */}
        {filteredItems.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIconCircle}>
              <Ionicons
                name="list-outline"
                size={28}
                color={Colors.textMuted}
              />
            </View>
            <Text style={styles.emptyTitle}>No items found</Text>
            <Text style={styles.emptySubtitle}>
              Try a different search or tap + to save a new reusable item.
            </Text>
          </View>
        ) : (
          <View style={styles.cardsStack}>
            {filteredItems.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                onEdit={handleOpenEdit}
                onDelete={handleDeleteItem}
              />
            ))}
          </View>
        )}

        {/* Subtle Footer Hint matching Stitch screen */}
        {filteredItems.length > 0 && (
          <View style={styles.footerHint}>
            <View style={styles.footerHintCircle}>
              <Ionicons
                name="add-circle-outline"
                size={28}
                color={Colors.textMuted}
              />
            </View>
            <Text style={styles.footerHintText}>
              Save frequently bought or packed items here to reuse them when
              creating tasks.
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Squircle Floating Action Button (bottom-right) */}
      <Pressable
        onPress={handleOpenAdd}
        style={({ pressed }) => [styles.fab, pressed && styles.fabPressed]}
        accessibilityRole="button"
        accessibilityLabel="Add new item"
      >
        <Ionicons name="add" size={28} color={Colors.textInverse} />
      </Pressable>

      <ItemFormModal
        visible={isModalOpen}
        editingItem={editingItem}
        defaultCategory={
          selectedCategory === "All" ? "Dairy" : selectedCategory
        }
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveItem}
      />
    </SafeAreaView>
  );
};

export default Items;

const styles = StyleSheet.create({
  screenWrap: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  headerBar: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: Fonts.weight.bold,
    color: Colors.primary,
  },
  countBadge: {
    backgroundColor: Colors.badgeBackground,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 9999,
  },
  countBadgeText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.bold,
    color: Colors.badgeText,
  },
  headerActionBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.surface,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  pressedScale: {
    transform: [{ scale: 0.95 }],
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 110,
  },
  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    paddingHorizontal: 14,
    height: 52,
    boxShadow: Colors.shadowInput,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: Fonts.size.base,
    color: Colors.textPrimary,
  },
  clearBtn: {
    padding: 4,
  },
  chipsScroll: {
    flexGrow: 0,
    marginTop: 14,
    marginBottom: 18,
  },
  chipsContent: {
    gap: 8,
    paddingVertical: 2,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 9999,
    backgroundColor: Colors.surfaceVariant,
  },
  chipActive: {
    backgroundColor: Colors.primary,
  },
  chipText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textSecondary,
  },
  chipTextActive: {
    color: Colors.textInverse,
  },
  sectionCaps: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 10,
    paddingHorizontal: 2,
  },
  cardsStack: {
    gap: 10,
  },
  emptyCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 28,
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginTop: 8,
  },
  emptyIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.inputBackground,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: Fonts.size.base,
    fontWeight: Fonts.weight.bold,
    color: Colors.textPrimary,
  },
  emptySubtitle: {
    fontSize: Fonts.size.sm,
    color: Colors.textSecondary,
    textAlign: "center",
    marginTop: 6,
  },
  footerHint: {
    marginTop: 28,
    alignItems: "center",
    paddingHorizontal: 24,
    opacity: 0.55,
  },
  footerHintCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.surfaceContainer,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  footerHintText: {
    fontSize: Fonts.size.sm,
    color: Colors.textSecondary,
    textAlign: "center",
    lineHeight: 20,
  },
  fab: {
    position: "absolute",
    right: 18,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
    boxShadow: Colors.fabShadow,
    elevation: 6,
  },
  fabPressed: {
    transform: [{ scale: 0.92 }],
  },
});
