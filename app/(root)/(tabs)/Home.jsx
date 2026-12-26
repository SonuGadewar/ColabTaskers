import { Colors, Fonts } from "@/constants/GlobalColors";
import { Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Home = () => {
  return (
    <SafeAreaView style={styles.homeWrap}>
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
});
