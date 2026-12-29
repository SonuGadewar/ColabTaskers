import { Colors, Fonts } from "@/constants/GlobalColors";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const MembersSection = ({ members, onInviteSubmit }) => {
  const [inviteQuery, setInviteQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleSendInvite = () => {
    const trimmed = inviteQuery.trim();
    if (!trimmed) return;
    onInviteSubmit?.(trimmed);
    setInviteQuery("");
  };

  const handleCopyLink = () => {
    setCopied(true);
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <View style={styles.section}>
      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>Members ({members.length})</Text>
        <Pressable
          onPress={() => inputRef.current?.focus()}
          style={({ pressed }) => [
            styles.invitePill,
            pressed && styles.pressedScale,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Invite member"
        >
          <Ionicons name="add" size={18} color={Colors.primary} />
          <Text style={styles.invitePillText}>Invite</Text>
        </Pressable>
      </View>

      {/* Horizontal Members */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.membersScroll}
      >
        {members.map((member) => (
          <View key={member.id} style={styles.memberItem}>
            <View style={styles.avatarOuter}>
              <View
                style={[
                  styles.avatarCircle,
                  member.isAdmin && styles.adminAvatarBorder,
                ]}
              >
                <Image source={member.avatar} style={styles.avatarImg} />
              </View>
              {member.isAdmin && (
                <View style={styles.adminBadge}>
                  <Text style={styles.adminBadgeText}>ADMIN</Text>
                </View>
              )}
            </View>
            <Text
              style={[
                styles.memberName,
                member.isAdmin && styles.adminMemberName,
              ]}
              numberOfLines={1}
            >
              {member.name}
            </Text>
          </View>
        ))}
      </ScrollView>

      {/* Search / Invite Input */}
      <View style={styles.inviteInputWrap}>
        <TextInput
          ref={inputRef}
          value={inviteQuery}
          onChangeText={setInviteQuery}
          placeholder="Search by email or phone..."
          placeholderTextColor={Colors.textMuted}
          style={styles.inviteInput}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="send"
          onSubmitEditing={handleSendInvite}
        />
        <Pressable
          onPress={handleSendInvite}
          style={({ pressed }) => [
            styles.sendButton,
            pressed && styles.pressedScaleStrong,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Send invite"
        >
          <Ionicons name="send" size={15} color={Colors.textInverse} />
        </Pressable>
      </View>

      {/* Share Invite Link Card */}
      <View style={styles.shareLinkCard}>
        <View style={styles.shareLinkLeft}>
          <View style={styles.linkIconCircle}>
            <Ionicons name="link-outline" size={20} color={Colors.primary} />
          </View>
          <View>
            <Text style={styles.shareLinkTitle}>Share invite link</Text>
            <View style={styles.expiresBadge}>
              <Text style={styles.expiresBadgeText}>EXPIRES IN 24H</Text>
            </View>
          </View>
        </View>

        <Pressable
          onPress={handleCopyLink}
          style={({ pressed }) => [
            styles.copyButton,
            pressed && styles.copyButtonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Copy invite link"
        >
          <Ionicons
            name={copied ? "checkmark" : "copy-outline"}
            size={20}
            color={copied ? Colors.primary : Colors.textSecondary}
          />
        </Pressable>
      </View>
    </View>
  );
};

export default MembersSection;

const styles = StyleSheet.create({
  section: {
    marginTop: 12,
    paddingHorizontal: 16,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: Fonts.weight.bold,
    color: Colors.textPrimary,
  },
  invitePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9999,
  },
  invitePillText: {
    fontSize: Fonts.size.sm,
    fontWeight: Fonts.weight.bold,
    color: Colors.primary,
  },
  membersScroll: {
    paddingBottom: 6,
    gap: 16,
  },
  memberItem: {
    alignItems: "center",
    gap: 8,
    width: 64,
  },
  avatarOuter: {
    position: "relative",
    alignItems: "center",
  },
  avatarCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    overflow: "hidden",
    backgroundColor: Colors.surfaceVariant,
  },
  adminAvatarBorder: {
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  avatarImg: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  adminBadge: {
    position: "absolute",
    bottom: -4,
    backgroundColor: Colors.primary,
    paddingHorizontal: 6,
    paddingVertical: 1.5,
    borderRadius: 9999,
  },
  adminBadgeText: {
    color: Colors.textInverse,
    fontSize: 8,
    fontWeight: Fonts.weight.bold,
    letterSpacing: 0.5,
  },
  memberName: {
    fontSize: Fonts.size.sm,
    color: Colors.textSecondary,
  },
  adminMemberName: {
    fontWeight: Fonts.weight.semibold,
    color: Colors.textPrimary,
  },
  inviteInputWrap: {
    marginTop: 18,
    position: "relative",
    justifyContent: "center",
  },
  inviteInput: {
    height: 48,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    paddingLeft: 16,
    paddingRight: 52,
    fontSize: Fonts.size.sm,
    color: Colors.textPrimary,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    boxShadow: Colors.shadowInput,
  },
  sendButton: {
    position: "absolute",
    right: 8,
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  shareLinkCard: {
    marginTop: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    boxShadow: Colors.shadowCard,
    elevation: 2,
  },
  shareLinkLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  linkIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  shareLinkTitle: {
    fontSize: Fonts.size.md,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textPrimary,
  },
  expiresBadge: {
    marginTop: 3,
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 9999,
    alignSelf: "flex-start",
  },
  expiresBadgeText: {
    fontSize: 10,
    fontWeight: Fonts.weight.bold,
    color: Colors.primary,
    letterSpacing: 0.4,
  },
  copyButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  copyButtonPressed: {
    backgroundColor: Colors.inputBackground,
  },
  pressedScale: {
    transform: [{ scale: 0.95 }],
  },
  pressedScaleStrong: {
    transform: [{ scale: 0.9 }],
  },
});
