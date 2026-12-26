import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SignUp = () => {
  const handleTogoLogin = () => {
    router.push("/SignIn");
  };

  return (
    <SafeAreaView>
      <View>
        <Text>SignUp</Text>
        <TouchableOpacity
          style={styles.loginBtn}
          onPress={() => {
            handleTogoLogin();
          }}
        >
          <Text style={styles.loginBtnText}>Login</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default SignUp;

const styles = StyleSheet.create({});
