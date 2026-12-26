import { Colors, Fonts } from "@/constants/GlobalColors";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

const Groups = () => {
  const [settingsState, setSettingsState] = useState({
    notification: true,
  });

  const notificationToggleSwitch = (event) => {
    try {
      //   console.log("event", event);
      setSettingsState((prevState) => ({
        ...prevState,
        notification: event,
      }));
    } catch (e) {
      console.error("[-] Error in notication toggle");
    }
  };

  return (
    <View style={styles.accountWrap}>
      <Text style={styles.accountTitle}>Groups</Text>

      {/* card  */}
      <View style={styles.accountCardWrap}>
        {/* change password tile  */}
        <View style={styles.accountCardTile}>
          {/* icon  */}
          <View style={styles.accountCardTileIcon}>
            <Ionicons name="people-outline" size={20} color={Colors.textPrimary} />
          </View>

          {/* text  */}
          <View style={styles.accountCardTileTextWarp}>
            <Text style={styles.accountCardTileText}>My Groups</Text>
          </View>

          {/* notification   */}
          <View style={styles.accountCardTileNotificationWrap}>
            <View style={styles.accountCardTileNotification}>
              <Text style={styles.accountCardTileNotificationNumber}>3</Text>
            </View>
          </View>

          {/* action  */}
          <View style={styles.accountCardTileActionWrap}>
            <Ionicons
              name="chevron-forward-outline"
              size={20}
              color={Colors.textPrimary}
            />
          </View>
        </View>

        {/* notification */}
        <View style={[styles.accountCardTile, styles.accountCardLastTile]}>
          {/* icon  */}
          <View style={styles.accountCardTileIcon}>
            <Ionicons name="log-out-outline" size={20} color={Colors.textPrimary} />
          </View>

          {/* text  */}
          <View style={styles.accountCardTileTextWarp}>
            <Text style={styles.accountCardTileText}>Leave a Group</Text>
          </View>

          {/* notification   */}
          <View style={styles.accountCardTileNotificationWrap}>
            {/* <View style={styles.accountCardTileNotification}>
              <Text style={styles.accountCardTileNotificationNumber}>9</Text>
            </View> */}
          </View>

          {/* action  */}
          <View style={styles.accountCardTileActionWrap}>
            {/* <Switch
              onValueChange={notificationToggleSwitch}
              value={settingsState.notification}
              style={{ transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }] }}
            /> */}
            <Ionicons
              name="chevron-forward-outline"
              size={20}
              color={Colors.textPrimary}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

export default Groups;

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
    boxShadow: Colors.shadowCard,
  },

  accountCardTile: {
    height: 40,
    flexDirection: "row",
    alignItems: "center",

    borderBottomWidth: StyleSheet.hairlineWidth, // thinnest line possible
    borderBottomColor: Colors.border, // or "rgba(0, 0, 0, 0.08)"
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
