import { Colors, Fonts } from "@/constants/GlobalColors";
import { useAuth } from "@/context/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const LogoutDeleteProfile = () => {
  const { signOut } = useAuth();
  const [settingsState, setSettingsState] = useState({
    darkMode: false,
  });

  const notificationToggleSwitch = (event) => {
    try {
      //   console.log("event", event);
      setSettingsState((prevState) => ({
        ...prevState,
        darkMode: event,
      }));
    } catch (e) {
      console.error("[-] Error in notication toggle");
    }
  };

  const handleLogout = () => {
    try {
      signOut();
      router.replace("/(auth)/SignIn");
    } catch (_e) {
      console.error("[-] Error in logout");
    }
  };

  return (
    <View style={styles.accountWrap}>
      <Text style={styles.accountTitle}>Action</Text>

      {/* card  */}
      <View style={styles.accountCardWrap}>
        {/* change password tile  */}
        <TouchableOpacity
          style={styles.accountCardTile}
          onPress={() => {
            handleLogout();
          }}
        >
          {/* icon  */}
          <View style={styles.accountCardTileIcon}>
            <Ionicons name="log-out-outline" size={20} color={Colors.textPrimary} />
          </View>

          {/* text  */}
          <View style={styles.accountCardTileTextWarp}>
            <Text style={styles.accountCardTileText}>Logout</Text>
          </View>

          {/* notification   */}
          <View style={styles.accountCardTileNotificationWrap}>
            {/* <View style={styles.accountCardTileNotification}>
              <Text style={styles.accountCardTileNotificationNumber}>3</Text>
            </View> */}
          </View>

          {/* action  */}
          {/* <TouchableOpacity style={styles.accountCardTileActionWrap}>
            <Ionicons
              name="chevron-forward-outline"
              size={20}
              color="#000000"
            />
          </TouchableOpacity> */}
        </TouchableOpacity>

        {/* notification */}
        <TouchableOpacity
          style={[styles.accountCardTile, styles.accountCardLastTile]}
        >
          {/* icon  */}
          <View style={styles.accountCardTileIcon}>
            <Ionicons name="trash-outline" size={20} color={Colors.danger} />
          </View>

          {/* text  */}
          <View style={styles.accountCardTileTextWarp}>
            <Text style={[styles.accountCardTileText, styles.alertText]}>
              Delect Account
            </Text>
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
              value={settingsState.darkMode}
              style={{ transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }] }}
            /> */}
            {/* <Ionicons
              name="chevron-forward-outline"
              size={20}
              color="#000000"
            /> */}
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default LogoutDeleteProfile;

const styles = StyleSheet.create({
  accountWrap: {
    marginTop: 20,
    // borderColor: "red",
    // borderWidth: 1,
    paddingHorizontal: 20,
    marginBottom: 50,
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
  alertText: {
    color: Colors.danger,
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
