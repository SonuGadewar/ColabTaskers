import { Colors, Fonts } from "@/constants/GlobalColors";
import { useAuth } from "@/context/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// components
import Account from "../../components/settings/Account";
import AppSetting from "../../components/settings/AppSetting";
import ChangePasswordModal from "../../components/settings/ChangePasswordModal";
import EditProfileModal from "../../components/settings/EditProfileModal";
import Groups from "../../components/settings/Groups";
import LogoutDeleteProfile from "../../components/settings/LogoutDeleteProfile";
import ProfileCard from "../../components/settings/ProfileCard";

const Settings = () => {
  const { user, updateUserProfile } = useAuth();
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);

  return (
    <SafeAreaView style={styles.settingsWrap} edges={["top"]}>
      {/* header  */}
      <View style={styles.settingHeaderWrap}>
        <View style={styles.settingHeaderTextWrap}>
          <Text style={styles.settingHeaderText}>Settings</Text>
        </View>
        <View style={styles.settingHeaderMenuWrap}>
          <Ionicons
            name="ellipsis-vertical"
            color={Colors.textPrimary}
            size={22}
            // elevation={1}
          />
        </View>
      </View>

      {/* setting body */}
      <ScrollView
        style={styles.settingBodyScroll}
        contentContainerStyle={styles.settingBodyContent}
      >
        {/* profile card */}
        <ProfileCard
          data={user}
          onEditPress={() => setIsEditProfileOpen(true)}
        />

        {/* account  */}
        <Account
          onChangePasswordPress={() => setIsChangePasswordOpen(true)}
        />

        {/* groups  */}
        <Groups />

        {/* app  */}
        <AppSetting />

        {/* logout / delete profile */}
        <LogoutDeleteProfile />
      </ScrollView>

      <EditProfileModal
        visible={isEditProfileOpen}
        currentName={user.name}
        email={user.email}
        onClose={() => setIsEditProfileOpen(false)}
        onSave={updateUserProfile}
      />

      <ChangePasswordModal
        visible={isChangePasswordOpen}
        onClose={() => setIsChangePasswordOpen(false)}
      />
    </SafeAreaView>
  );
};

export default Settings;

const styles = StyleSheet.create({
  settingsWrap: {
    flex: 1,
    backgroundColor: Colors.background,
    // paddingRight: 10,
    // paddingLeft: 10,
    // borderColor: "red",
    // borderWidth: 1,
  },
  settingHeaderWrap: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 40,
    paddingHorizontal: 20,
    // borderColor: "red",
    // borderWidth: 1,
    // backgroundColor: "#DBE1FF",
    // borderBottomWidth: 0.2,
    // borderBottomColor: "rgba(0,0,0,0.02)",
  },

  settingHeaderText: {
    fontSize: Fonts.size.xl,
    fontWeight: Fonts.weight.medium,
  },
  settingHeaderMenuWrap: {
    // height: 40,
    // width: 40,
    // borderRadius: 20,
  },

  settingBodyScroll: {
    flex: 1,
  },
  settingBodyContent: {
    paddingBottom: 32,
  },

  profileCardWrap: {
    backgroundColor: Colors.surface,
    marginHorizontal: 20,
    marginTop: 30,
    borderRadius: 10,
    height: 250,
    // elevation: 1,
    shadowColor: Colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },

  profileCardImgWrap: {
    justifyContent: "center", // centers horizontally (or along main axis)
    alignItems: "center", // centers vertically (or along cross axis)
    marginTop: 20, // optional spacing from the top of the card
    marginBottom: 10,
  },
  profileCardImg: {
    height: 100,
    width: 100,
    borderRadius: 50, // Tip: for a perfect circle, use width/2 (35)
    // alignSelf: "center", // centers this item along the cross axis
  },

  profileCardUserName: {
    // borderColor: "red",
    // borderWidth: 1,
    height: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  profileCardUserNameText: {
    fontSize: Fonts.size.xl,
    fontWeight: Fonts.weight.medium,
  },
  profileCardEmailName: {
    height: 25,
    justifyContent: "center",
    alignItems: "center",
  },

  profileCardEmailText: {
    fontSize: Fonts.size.md,
    fontWeight: Fonts.weight.medium,
    color: Colors.textEmail,
  },

  profileCardEditBtnWrap: {
    // borderColor: "red",
    // borderWidth: 1,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },

  profileCardEditBtn: {
    borderColor: Colors.primary,
    borderWidth: 2,
    height: 40,
    width: "70%",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  profileCardEditBtnText: {
    fontSize: Fonts.size.lg,
    fontWeight: Fonts.weight.semibold,
    color: Colors.primary,
  },
});
