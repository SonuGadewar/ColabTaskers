import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const ProfileCard = ({ data = {} }) => {
  console.log(data);
  return (
    <View style={styles.profileCardWrap}>
      {/* profile picture */}
      <View style={styles.profileCardImgWrap}>
        <Image
          source={require("../../../assets/images/user.png")}
          style={styles.profileCardImg}
          elevation={5}
        />
      </View>

      <View style={styles.profileCardUserName}>
        <Text style={styles.profileCardUserNameText}>
          {data.name ?? "User"}
        </Text>
      </View>

      <View style={styles.profileCardEmailName}>
        <Text style={styles.profileCardEmailText}>
          {data.email ?? "No email"}
        </Text>
      </View>

      <View style={styles.profileCardEditBtnWrap}>
        <TouchableOpacity style={styles.profileCardEditBtn} onPress={() => {}}>
          <Text style={styles.profileCardEditBtnText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* <Text>Settings</Text> */}
    </View>
  );
};

export default ProfileCard;

const styles = StyleSheet.create({
  profileCardWrap: {
    backgroundColor: "#ffffff",
    marginHorizontal: 20,
    marginTop: 30,
    borderRadius: 10,
    height: 250,
    // elevation: 1,
    boxShadow: "0px 0px 5px 3px rgba(0, 0, 0, .05)",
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
    fontSize: 22,
    fontWeight: 500,
  },
  profileCardEmailName: {
    height: 25,
    justifyContent: "center",
    alignItems: "center",
  },

  profileCardEmailText: {
    fontSize: 15,
    fontWeight: 500,
    color: "#5C5F61",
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
    borderColor: "#2563EB",
    borderWidth: 2,
    height: 40,
    width: "70%",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  profileCardEditBtnText: {
    fontSize: 18,
    fontWeight: 600,
    color: "#2563EB",
  },
});
