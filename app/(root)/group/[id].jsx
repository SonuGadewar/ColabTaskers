import MasterItemsSection from "@/app/components/group/MasterItemsSection";
import MembersSection from "@/app/components/group/MembersSection";
import NewListModal from "@/app/components/group/NewListModal";
import ShoppingListsSection from "@/app/components/group/ShoppingListsSection";
import { Colors, Fonts } from "@/constants/GlobalColors";
import { getGroupDetails } from "@/constants/mockGroups";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const DEFAULT_AVATAR = require("../../../assets/images/user.png");

const GroupDetailScreen = () => {
  const { id, name, emoji } = useLocalSearchParams();
  const groupId = Array.isArray(id) ? id[0] : id;
  const fallbackName = Array.isArray(name) ? name[0] : name;
  const fallbackEmoji = Array.isArray(emoji) ? emoji[0] : emoji;

  const group = getGroupDetails(groupId, {
    name: fallbackName,
    emoji: fallbackEmoji,
  });

  const [members, setMembers] = useState(group.members);
  const [shoppingLists, setShoppingLists] = useState(group.shoppingLists);
  const [isNewListOpen, setIsNewListOpen] = useState(false);

  useEffect(() => {
    const resolved = getGroupDetails(groupId, {
      name: fallbackName,
      emoji: fallbackEmoji,
    });
    setMembers(resolved.members);
    setShoppingLists(resolved.shoppingLists);
  }, [groupId, fallbackName, fallbackEmoji]);

  const handleInviteSubmit = (query) => {
    const label = query.includes("@") ? query.split("@")[0] : query;
    const displayName = label.charAt(0).toUpperCase() + label.slice(1);
    setMembers((prev) => [
      ...prev,
      {
        id: `member-${Date.now()}`,
        name: displayName,
        isAdmin: false,
        avatar: DEFAULT_AVATAR,
      },
    ]);
  };

  const handleCreateList = (title) => {
    setShoppingLists((prev) => [
      {
        id: `list-${Date.now()}`,
        title,
        itemCount: 0,
        status: "Active",
        createdBy: "Sonu",
        creatorAvatar: DEFAULT_AVATAR,
      },
      ...prev,
    ]);
  };

  return (
    <SafeAreaView style={styles.screenWrap} edges={["top", "bottom"]}>
      {/* Top App Bar */}
      <View style={styles.headerBar}>
        <View style={styles.headerLeft}>
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [
              styles.iconButton,
              pressed && styles.iconButtonPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="arrow-back" size={24} color={Colors.primary} />
          </Pressable>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {group.emoji} {group.name}
          </Text>
        </View>

        <Pressable
          onPress={() =>
            Alert.alert(group.name, "Group options coming soon.")
          }
          style={({ pressed }) => [
            styles.iconButton,
            pressed && styles.iconButtonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Group menu"
        >
          <Ionicons
            name="ellipsis-vertical"
            size={20}
            color={Colors.textSecondary}
          />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <MembersSection
          members={members}
          onInviteSubmit={handleInviteSubmit}
        />

        <MasterItemsSection
          totalCount={group.masterItemsCount}
          previewEmojis={group.masterPreviewEmojis}
          onManagePress={() =>
            Alert.alert(
              "Master Items",
              "Master Items Management screen is next."
            )
          }
        />

        <ShoppingListsSection
          lists={shoppingLists}
          onNewListPress={() => setIsNewListOpen(true)}
          onListPress={() => router.push("/(root)/(tabs)/Lists")}
        />
      </ScrollView>

      <NewListModal
        visible={isNewListOpen}
        onClose={() => setIsNewListOpen(false)}
        onCreate={handleCreateList}
      />
    </SafeAreaView>
  );
};

export default GroupDetailScreen;

const styles = StyleSheet.create({
  screenWrap: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  headerBar: {
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 6,
    paddingRight: 8,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: Fonts.weight.bold,
    color: Colors.textPrimary,
    flexShrink: 1,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  iconButtonPressed: {
    backgroundColor: "rgba(0, 0, 0, 0.05)",
    transform: [{ scale: 0.95 }],
  },
  scrollContent: {
    paddingBottom: 32,
  },
});
