import { Colors, Fonts } from "@/constants/GlobalColors";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, StyleSheet, Switch, Text, View } from "react-native";

const Account = ({ onChangePasswordPress }) => {
  const [settingsState, setSettingsState] = useState({
    notification: true,
  });

  const notificationToggleSwitch = (event) => {
    try {
      setSettingsState((prevState) => ({
        ...prevState,
        notification: event,
      }));
    } catch (_e) {
      console.error("[-] Error in notification toggle");
    }
  };

  return (
    <View style={styles.accountWrap}>
      <Text style={styles.accountTitle}>Account</Text>

      {/* card  */}
      <View style={styles.accountCardWrap}>
        {/* change password tile  */}
        <Pressable
          onPress={onChangePasswordPress}
          style={({ pressed }) => [
            styles.accountCardTile,
            pressed && styles.accountCardTilePressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Change Password"
        >
          {/* icon  */}
          <View style={styles.accountCardTileIcon}>
            <Ionicons name="lock-closed-outline" size={20} color={Colors.textPrimary} />
          </View>

          {/* text  */}
          <View style={styles.accountCardTileTextWarp}>
            <Text style={styles.accountCardTileText}>Change Password</Text>
          </View>

          {/* notification   */}
          <View style={styles.accountCardTileNotificationWrap}>
            {/* <View style={styles.accountCardTileNotification}>
              <Text style={styles.accountCardTileNotificationNumber}>9</Text>
            </View> */}
          </View>

          {/* action  */}
          <View style={styles.accountCardTileActionWrap}>
            <Ionicons
              name="chevron-forward-outline"
              size={20}
              color={Colors.textPrimary}
            />
          </View>
        </Pressable>

        {/* notification */}
        <View style={[styles.accountCardTile, styles.accountCardLastTile]}>
          {/* icon  */}
          <View style={styles.accountCardTileIcon}>
            <Ionicons name="notifications-outline" size={20} color={Colors.textPrimary} />
          </View>

          {/* text  */}
          <View style={styles.accountCardTileTextWarp}>
            <Text style={styles.accountCardTileText}>Notifications</Text>
          </View>

          {/* notification   */}
          <View style={styles.accountCardTileNotificationWrap}>
            {/* <View style={styles.accountCardTileNotification}>
              <Text style={styles.accountCardTileNotificationNumber}>9</Text>
            </View> */}
          </View>

          {/* action  */}
          <View style={styles.accountCardTileActionWrap}>
            <Switch
              onValueChange={notificationToggleSwitch}
              value={settingsState.notification}
              style={{ transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }] }}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

export default Account;

const styles = StyleSheet.create({
  accountWrap: {
    marginTop: 20,
    // borderColor: "red",
    // borderWidth: 1,
    paddingHorizontal: 20,
  },

  accountTitle: {
    fontSize: Fonts.size.lg,
    fontWeight: Fonts.weight.medium,
    color: Colors.textSecondary,
  },

  accountCardWrap: {
    backgroundColor: Colors.surface,
    borderRadius: 10,
    marginTop: 5,
    // elevation: 5,
    boxShadow: Colors.shadowCard,
  },

  accountCardTile: {
    height: 44,
    flexDirection: "row",
    alignItems: "center",

    borderBottomWidth: StyleSheet.hairlineWidth, // thinnest line possible
    borderBottomColor: Colors.border, // or "rgba(0, 0, 0, 0.08)"
  },
  accountCardTilePressed: {
    backgroundColor: Colors.inputBackground,
  },

  accountCardLastTile: {
    borderBottomWidth: 0, // removes border on the last item
  },

  accountCardTileIcon: {
    width: "10%",
    justifyContent: "center",
    alignItems: "center",

    // borderColor: "red",
    // borderWidth: 1,
    height: "100%",
    marginLeft: 5,
  },

  accountCardTileTextWarp: {
    width: "62%",
    justifyContent: "center",
    // alignItems: "center",

    // borderColor: "red",
    // borderWidth: 1,
    height: "100%",
  },

  accountCardTileText: {
    fontSize: Fonts.size.base,
    color: Colors.textPrimary,
    fontWeight: Fonts.weight.medium,
  },

  accountCardTileNotificationWrap: {
    width: "15%",
    height: "100%",
    // borderColor: "red",
    // borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  accountCardTileNotification: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 10,
    borderRadius: 10,
  },

  accountCardTileNotificationNumber: {
    color: Colors.textInverse,
    fontSize: Fonts.size.md,
    fontWeight: Fonts.weight.medium,
  },

  accountCardTileActionWrap: {
    width: "11%",
    height: "100%",
    // borderColor: "red",
    // borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
