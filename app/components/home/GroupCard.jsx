import { Colors, Fonts } from "@/constants/GlobalColors";
import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

const DEFAULT_AVATAR = require("../../../assets/images/user.png");

const GroupCard = ({
  group,
  onPress,
  showRoleBadge = false,
  activeTaskCount,
}) => {
  const avatars = group.avatars?.length ? group.avatars : [DEFAULT_AVATAR];
  const memberLabel = group.memberCount === 1 ? "member" : "members";
  const roleLabel = group.isDefault
    ? "Personal"
    : group.isAdmin
      ? "Admin"
      : "Member";

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      accessibilityRole="button"
      accessibilityLabel={`${group.name}, ${group.lastActive}, ${group.memberCount} ${memberLabel}`}
    >
      <View style={styles.topRow}>
        <View style={styles.titleBlock}>
          <View style={styles.titleRow}>
            <Text style={styles.groupTitle} numberOfLines={1}>
              {group.emoji} {group.name}
            </Text>
            {showRoleBadge && (
              <View
                style={[
                  styles.roleBadge,
                  group.isAdmin
                    ? styles.roleBadgeAdmin
                    : styles.roleBadgeMember,
                ]}
              >
                <Text
                  style={[
                    styles.roleBadgeText,
                    group.isAdmin
                      ? styles.roleBadgeTextAdmin
                      : styles.roleBadgeTextMember,
                  ]}
                >
                  {roleLabel}
                </Text>
              </View>
            )}
          </View>
          <View style={styles.activityRow}>
            <Ionicons
              name="time-outline"
              size={15}
              color={Colors.textSecondary}
            />
            <Text style={styles.activityText}>{group.lastActive}</Text>
          </View>
        </View>
        <Ionicons
          name="chevron-forward"
          size={20}
          color={Colors.textSecondary}
        />
      </View>

      <View style={styles.bottomRow}>
        <View style={styles.avatarStack}>
          {avatars.map((source, index) => (
            <View
              key={`${group.id}-avatar-${index}`}
              style={[
                styles.avatarWrap,
                index > 0 && styles.avatarOverlap,
              ]}
            >
              <Image source={source} style={styles.avatarImg} />
            </View>
          ))}

          {group.extraCount > 0 && (
            <View style={[styles.avatarWrap, styles.avatarOverlap, styles.extraBadge]}>
              <Text style={styles.extraBadgeText}>+{group.extraCount}</Text>
            </View>
          )}
        </View>

        <View style={styles.rightMetaRow}>
          {typeof activeTaskCount === "number" && (
            <View style={styles.taskCountPill}>
              <Text style={styles.taskCountText}>
                {activeTaskCount} {activeTaskCount === 1 ? "task" : "tasks"}
              </Text>
            </View>
          )}
          <Text style={styles.memberCountText}>
            {group.memberCount} {memberLabel}
          </Text>
        </View>
      </View>
    </Pressable>
  );
};

export default GroupCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(195, 198, 215, 0.25)",
    boxShadow: Colors.shadowCard,
    elevation: 2,
  },
  cardPressed: {
    transform: [{ scale: 0.985 }],
    opacity: 0.95,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  titleBlock: {
    flex: 1,
    paddingRight: 8,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  groupTitle: {
    fontSize: Fonts.size.base,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textPrimary,
    lineHeight: 22,
    flexShrink: 1,
  },
  roleBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 9999,
  },
  roleBadgeAdmin: {
    backgroundColor: Colors.primarySoft,
  },
  roleBadgeMember: {
    backgroundColor: Colors.inputBackground,
  },
  roleBadgeText: {
    fontSize: 11,
    fontWeight: Fonts.weight.semibold,
  },
  roleBadgeTextAdmin: {
    color: Colors.primary,
  },
  roleBadgeTextMember: {
    color: Colors.textSecondary,
  },
  activityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 2,
  },
  activityText: {
    fontSize: Fonts.size.sm,
    fontWeight: Fonts.weight.regular,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  avatarStack: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatarWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: Colors.surface,
    overflow: "hidden",
    backgroundColor: Colors.surfaceVariant,
  },
  avatarOverlap: {
    marginLeft: -8,
  },
  avatarImg: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  extraBadge: {
    justifyContent: "center",
    alignItems: "center",
  },
  extraBadgeText: {
    fontSize: 10,
    fontWeight: Fonts.weight.bold,
    color: Colors.textSecondary,
  },
  rightMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  taskCountPill: {
    backgroundColor: Colors.badgeBackground,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 9999,
  },
  taskCountText: {
    fontSize: 11,
    fontWeight: Fonts.weight.semibold,
    color: Colors.badgeText,
  },
  memberCountText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textSecondary,
  },
});
