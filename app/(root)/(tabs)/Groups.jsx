import CreateGroupCard from "@/app/components/home/CreateGroupCard";
import CreateGroupModal from "@/app/components/home/CreateGroupModal";
import GroupCard from "@/app/components/home/GroupCard";
import { Colors, Fonts } from "@/constants/GlobalColors";
import { useGroups } from "@/context/GroupsContext";
import { useTasks } from "@/context/TasksContext";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const GROUP_FILTERS = [
  { id: "All", label: "All", icon: "people-outline" },
  { id: "Admin", label: "Created by Me", icon: "shield-checkmark-outline" },
  { id: "Joined", label: "Joined", icon: "person-add-outline" },
];

const Groups = () => {
  const { groups, createGroup } = useGroups();
  const { tasks } = useTasks();
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isCreateModalVisible, setIsCreateModalVisible] = useState(false);

  const activeTaskCounts = useMemo(() => {
    const counts = {};
    for (const task of tasks) {
      if (task.status === "Active") {
        counts[task.groupId] = (counts[task.groupId] || 0) + 1;
      }
    }
    return counts;
  }, [tasks]);

  const filterCounts = useMemo(
    () => ({
      All: groups.length,
      Admin: groups.filter((group) => group.isAdmin).length,
      Joined: groups.filter((group) => !group.isAdmin).length,
    }),
    [groups]
  );

  const filteredGroups = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return groups.filter((group) => {
      const matchesFilter =
        selectedFilter === "All" ||
        (selectedFilter === "Admin" ? group.isAdmin : !group.isAdmin);
      const matchesQuery =
        !query || group.name.toLowerCase().includes(query);
      return matchesFilter && matchesQuery;
    });
  }, [groups, selectedFilter, searchQuery]);

  const handleOpenGroupDetail = (group) => {
    router.push({
      pathname: "/(root)/group/[id]",
      params: {
        id: group.id,
        name: group.name,
        emoji: group.emoji,
      },
    });
  };

  const handleCreateGroup = ({ name, emoji }) => {
    createGroup({ name, emoji });
    setSelectedFilter("All");
  };

  return (
    <SafeAreaView style={styles.screenWrap} edges={["top"]}>
      <View style={styles.headerRow}>
        <View style={styles.titleGroup}>
          <Text style={styles.screenTitle}>All Groups</Text>
          <View style={styles.countBadge}>
            <Text style={styles.countBadgeText}>{groups.length}</Text>
          </View>
        </View>

        <Pressable
          onPress={() => setIsCreateModalVisible(true)}
          style={({ pressed }) => [
            styles.newGroupBtn,
            pressed && styles.btnPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Create group"
        >
          <Ionicons name="add" size={18} color={Colors.textInverse} />
          <Text style={styles.newGroupBtnText}>New Group</Text>
        </Pressable>
      </View>

      <View style={styles.searchWrap}>
        <Ionicons
          name="search-outline"
          size={19}
          color={Colors.textMuted}
          style={styles.searchIcon}
        />
        <TextInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search groups..."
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

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterBar}
        contentContainerStyle={styles.filterContent}
      >
        {GROUP_FILTERS.map((option) => {
          const isSelected = selectedFilter === option.id;
          const count = filterCounts[option.id] ?? 0;

          return (
            <Pressable
              key={option.id}
              onPress={() => setSelectedFilter(option.id)}
              style={({ pressed }) => [
                styles.filterChip,
                isSelected && styles.filterChipActive,
                pressed && styles.chipPressed,
              ]}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
            >
              <Ionicons
                name={option.icon}
                size={15}
                color={isSelected ? Colors.textInverse : Colors.textSecondary}
              />
              <Text
                style={[
                  styles.filterChipText,
                  isSelected && styles.filterChipTextActive,
                ]}
              >
                {option.label}
              </Text>
              <View
                style={[
                  styles.filterCount,
                  isSelected && styles.filterCountActive,
                ]}
              >
                <Text
                  style={[
                    styles.filterCountText,
                    isSelected && styles.filterCountTextActive,
                  ]}
                >
                  {count}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
      >
        {filteredGroups.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIconCircle}>
              <Ionicons
                name="people-outline"
                size={28}
                color={Colors.primary}
              />
            </View>
            <Text style={styles.emptyTitle}>No groups found</Text>
            <Text style={styles.emptySubtitle}>
              {searchQuery.trim()
                ? "Try a different search term or switch filters."
                : selectedFilter === "Joined"
                  ? "Groups shared with you by others will appear here."
                  : "Create a group to collaborate on tasks and checklists."}
            </Text>
          </View>
        ) : (
          <View style={styles.cardsStack}>
            {filteredGroups.map((group) => (
              <GroupCard
                key={group.id}
                group={group}
                showRoleBadge
                activeTaskCount={activeTaskCounts[group.id] || 0}
                onPress={() => handleOpenGroupDetail(group)}
              />
            ))}

            {selectedFilter !== "Joined" && !searchQuery.trim() && (
              <CreateGroupCard onPress={() => setIsCreateModalVisible(true)} />
            )}
          </View>
        )}
      </ScrollView>

      <CreateGroupModal
        visible={isCreateModalVisible}
        onClose={() => setIsCreateModalVisible(false)}
        onCreate={handleCreateGroup}
      />
    </SafeAreaView>
  );
};

export default Groups;

const styles = StyleSheet.create({
  screenWrap: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 12,
  },
  titleGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  screenTitle: {
    fontSize: Fonts.size.xl,
    fontWeight: Fonts.weight.bold,
    color: Colors.textPrimary,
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
  newGroupBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 9999,
    boxShadow: Colors.shadowCard,
  },
  newGroupBtnText: {
    fontSize: Fonts.size.sm,
    fontWeight: Fonts.weight.bold,
    color: Colors.textInverse,
  },
  btnPressed: {
    transform: [{ scale: 0.96 }],
  },
  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    marginHorizontal: 18,
    marginBottom: 10,
    paddingHorizontal: 12,
    height: 46,
    boxShadow: Colors.shadowInput,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: Fonts.size.base,
    color: Colors.textPrimary,
  },
  clearBtn: {
    padding: 4,
  },
  filterBar: {
    flexGrow: 0,
    flexShrink: 0,
    marginBottom: 8,
  },
  filterContent: {
    paddingHorizontal: 18,
    gap: 8,
    paddingVertical: 4,
    alignItems: "center",
  },
  filterChip: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 36,
    gap: 6,
    backgroundColor: Colors.surface,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  filterChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  chipPressed: {
    opacity: 0.88,
  },
  filterChipText: {
    fontSize: Fonts.size.sm,
    lineHeight: 18,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textSecondary,
    includeFontPadding: false,
  },
  filterChipTextActive: {
    color: Colors.textInverse,
  },
  filterCount: {
    backgroundColor: Colors.inputBackground,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 9999,
  },
  filterCountActive: {
    backgroundColor: "rgba(255, 255, 255, 0.22)",
  },
  filterCountText: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: Fonts.weight.bold,
    color: Colors.textSecondary,
    includeFontPadding: false,
  },
  filterCountTextActive: {
    color: Colors.textInverse,
  },
  listContent: {
    paddingHorizontal: 18,
    paddingTop: 6,
    paddingBottom: 32,
  },
  cardsStack: {
    gap: 14,
  },
  emptyCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 28,
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginTop: 12,
  },
  emptyIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: Fonts.size.lg,
    fontWeight: Fonts.weight.bold,
    color: Colors.textPrimary,
  },
  emptySubtitle: {
    fontSize: Fonts.size.sm,
    color: Colors.textSecondary,
    textAlign: "center",
    marginTop: 6,
  },
});
