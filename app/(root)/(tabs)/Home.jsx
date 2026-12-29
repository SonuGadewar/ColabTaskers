import CreateGroupCard from "@/app/components/home/CreateGroupCard";
import CreateGroupModal from "@/app/components/home/CreateGroupModal";
import GroupCard from "@/app/components/home/GroupCard";
import { Colors, Fonts } from "@/constants/GlobalColors";
import { INITIAL_GROUPS } from "@/constants/mockGroups";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Home = () => {
  const [groups, setGroups] = useState(INITIAL_GROUPS);
  const [isCreateModalVisible, setIsCreateModalVisible] = useState(false);

  const handleOpenGroups = () => {
    router.push("/(root)/(tabs)/Groups");
  };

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
    const newGroup = {
      id: `group-${Date.now()}`,
      emoji,
      name,
      lastActive: "Active just now",
      avatars: [require("../../../assets/images/user.png")],
      extraCount: 0,
      memberCount: 1,
    };
    setGroups((prev) => [newGroup, ...prev]);
  };

  return (
    <SafeAreaView style={styles.homeWrap} edges={["top"]}>
      {/* user welcome  */}
      <View style={styles.userWelcomeWrap}>
        <View style={styles.userWelcomeTextWrap}>
          <Text style={styles.userWelcomeText}>Hi, Sonu 👋</Text>
        </View>
        <View style={styles.userWelcomeImgWrap}>
          <Image
            source={require("../../../assets/images/user.png")}
            style={styles.userWelcomeImg}
            elevation={5}
          />
        </View>
      </View>

      {/* groups content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* section heading */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleGroup}>
            <Text style={styles.sectionTitle}>Your Groups</Text>
            <View style={styles.countBadge}>
              <Text style={styles.countBadgeText}>{groups.length}</Text>
            </View>
          </View>

          <Pressable
            onPress={handleOpenGroups}
            style={({ pressed }) => [pressed && styles.seeAllPressed]}
            accessibilityRole="button"
            accessibilityLabel="See all groups"
          >
            <Text style={styles.seeAllText}>See all</Text>
          </Pressable>
        </View>

        {/* groups list */}
        <View style={styles.groupsList}>
          {groups.map((group) => (
            <GroupCard
              key={group.id}
              group={group}
              onPress={() => handleOpenGroupDetail(group)}
            />
          ))}

          <CreateGroupCard onPress={() => setIsCreateModalVisible(true)} />
        </View>
      </ScrollView>

      {/* floating action button */}
      <Pressable
        onPress={() => setIsCreateModalVisible(true)}
        style={({ pressed }) => [styles.fab, pressed && styles.fabPressed]}
        accessibilityRole="button"
        accessibilityLabel="Create group"
      >
        <Ionicons name="add" size={28} color={Colors.textInverse} />
      </Pressable>

      <CreateGroupModal
        visible={isCreateModalVisible}
        onClose={() => setIsCreateModalVisible(false)}
        onCreate={handleCreateGroup}
      />
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  homeWrap: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingRight: 10,
    paddingLeft: 10,
    // borderColor:"red",
    // borderWidth:1,
  },

  userWelcomeWrap: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 40,
    paddingHorizontal: 10,
    // borderColor:"red",
    // borderWidth:1,
  },

  userWelcomeText: {
    fontSize: Fonts.size.xl,
    fontWeight: Fonts.weight.medium,
    // color:'#2762EA',
  },

  userWelcomeImgWrap: {
    height: 40,
    width: 40,
    borderRadius: 20,
  },

  userWelcomeImg: {
    height: "100%",
    width: "100%",
    resizeMode: "contain",
    borderRadius: 20,
  },

  scrollContent: {
    paddingHorizontal: 10,
    paddingTop: 24,
    paddingBottom: 96,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  sectionTitleGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: Fonts.weight.semibold,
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
    fontWeight: Fonts.weight.semibold,
    color: Colors.badgeText,
  },

  seeAllText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.semibold,
    color: Colors.primary,
  },

  seeAllPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.96 }],
  },

  groupsList: {
    gap: 16,
  },

  fab: {
    position: "absolute",
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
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
