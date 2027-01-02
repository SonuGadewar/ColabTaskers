import { Colors, Fonts } from "@/constants/GlobalColors";
import { useAuth } from "@/context/AuthContext";
import { useKeyboardInset } from "@/hooks/useKeyboardInset";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SignIn = () => {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const scrollViewRef = useRef(null);
  const { keyboardHeight, isKeyboardVisible } = useKeyboardInset();

  useEffect(() => {
    if (isKeyboardVisible) {
      const timer = setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [isKeyboardVisible]);

  const handleFieldFocus = (fieldName) => {
    setFocusedField(fieldName);
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 80);
  };

  const handleLogin = () => {
    signIn({ email });
    router.replace("/(root)/(tabs)/Home");
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.flexOne}
      >
        <ScrollView
          ref={scrollViewRef}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scrollContent,
            isKeyboardVisible && styles.scrollContentKeyboard,
            keyboardHeight > 0 && { paddingBottom: keyboardHeight + 24 },
          ]}
          keyboardShouldPersistTaps="handled"
        >
          {/* Brand Header */}
          <View style={styles.brandSection}>
            <View style={styles.logoTile}>
              <Image
                source={require("../../assets/images/colaboration.png")}
                resizeMode="contain"
                style={styles.logoImg}
              />
            </View>
            <Text style={styles.appTitle}>Colab Taskers</Text>
            <Text style={styles.appSubtitle}>
              Task collaboration made effortless
            </Text>
          </View>

          {/* Sign In Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Welcome back</Text>
            <Text style={styles.cardSubtitle}>
              Sign in to manage your groups, tasks, and checklists.
            </Text>

            {/* Email */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Email</Text>
              <View
                style={[
                  styles.inputShell,
                  focusedField === "email" && styles.inputShellFocused,
                ]}
              >
                <Ionicons
                  name="mail-outline"
                  size={18}
                  color={
                    focusedField === "email"
                      ? Colors.primary
                      : Colors.textMuted
                  }
                />
                <TextInput
                  style={styles.input}
                  placeholder="name@example.com"
                  placeholderTextColor={Colors.textMuted}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="email"
                  textContentType="emailAddress"
                  value={email}
                  onChangeText={setEmail}
                  onFocus={() => handleFieldFocus("email")}
                  onBlur={() => setFocusedField(null)}
                  returnKeyType="next"
                />
              </View>
            </View>

            {/* Password */}
            <View style={styles.fieldGroup}>
              <View style={styles.passwordLabelRow}>
                <Text style={styles.fieldLabel}>Password</Text>
                <Pressable
                  onPress={() =>
                    Alert.alert(
                      "Reset Password",
                      "Password recovery will be available once auth is connected."
                    )
                  }
                  hitSlop={8}
                  accessibilityRole="button"
                >
                  <Text style={styles.forgotText}>Forgot password?</Text>
                </Pressable>
              </View>

              <View
                style={[
                  styles.inputShell,
                  focusedField === "password" && styles.inputShellFocused,
                ]}
              >
                <Ionicons
                  name="lock-closed-outline"
                  size={18}
                  color={
                    focusedField === "password"
                      ? Colors.primary
                      : Colors.textMuted
                  }
                />
                <TextInput
                  style={styles.input}
                  placeholder="Enter your password"
                  placeholderTextColor={Colors.textMuted}
                  autoCapitalize="none"
                  autoCorrect={false}
                  secureTextEntry={!showPassword}
                  textContentType="password"
                  autoComplete="password"
                  value={password}
                  onChangeText={setPassword}
                  onFocus={() => handleFieldFocus("password")}
                  onBlur={() => setFocusedField(null)}
                  returnKeyType="done"
                  onSubmitEditing={handleLogin}
                />
                <Pressable
                  onPress={() => setShowPassword((prev) => !prev)}
                  hitSlop={8}
                  style={styles.eyeBtn}
                  accessibilityRole="button"
                  accessibilityLabel={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  <Ionicons
                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                    size={19}
                    color={Colors.textMuted}
                  />
                </Pressable>
              </View>
            </View>

            {/* Primary Sign In Button */}
            <Pressable
              onPress={handleLogin}
              style={({ pressed }) => [
                styles.loginBtn,
                pressed && styles.loginBtnPressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel="Sign In"
            >
              <Text style={styles.loginBtnText}>Sign In</Text>
              <Ionicons
                name="arrow-forward"
                size={18}
                color={Colors.textInverse}
              />
            </Pressable>
          </View>

          {/* Footer Link */}
          <View style={styles.signUpRow}>
            <Text style={styles.signUpPrompt}>
              {"Don't have an account?"}
            </Text>
            <Pressable
              onPress={() => router.replace("/(auth)/SignUp")}
              hitSlop={8}
              accessibilityRole="button"
            >
              <Text style={styles.signUpLink}>Sign Up</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignIn;

const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingVertical: 28,
  },
  scrollContentKeyboard: {
    justifyContent: "flex-start",
    paddingTop: 12,
  },
  brandSection: {
    alignItems: "center",
    marginBottom: 26,
  },
  logoTile: {
    width: 92,
    height: 92,
    borderRadius: 26,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    alignItems: "center",
    justifyContent: "center",
    boxShadow: Colors.shadowCard,
    elevation: 3,
    marginBottom: 14,
  },
  logoImg: {
    width: 64,
    height: 64,
  },
  appTitle: {
    fontSize: 28,
    fontWeight: Fonts.weight.bold,
    color: Colors.textPrimary,
    letterSpacing: -0.4,
  },
  appSubtitle: {
    fontSize: Fonts.size.sm,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  card: {
    width: "100%",
    maxWidth: 420,
    alignSelf: "center",
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 22,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    boxShadow: Colors.shadowCard,
    elevation: 3,
  },
  cardTitle: {
    fontSize: Fonts.size.xl,
    fontWeight: Fonts.weight.bold,
    color: Colors.textPrimary,
  },
  cardSubtitle: {
    fontSize: Fonts.size.sm,
    color: Colors.textSecondary,
    marginTop: 4,
    marginBottom: 20,
    lineHeight: 20,
  },
  fieldGroup: {
    marginBottom: 16,
  },
  fieldLabel: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textSecondary,
    marginBottom: 7,
  },
  passwordLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  forgotText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.semibold,
    color: Colors.primary,
    marginBottom: 7,
  },
  inputShell: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: Colors.inputBackground,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.border,
    paddingHorizontal: 14,
    height: 48,
  },
  inputShellFocused: {
    backgroundColor: Colors.surface,
    borderColor: Colors.primary,
  },
  input: {
    flex: 1,
    fontSize: Fonts.size.base,
    color: Colors.textPrimary,
    height: "100%",
  },
  eyeBtn: {
    padding: 4,
  },
  loginBtn: {
    marginTop: 6,
    height: 50,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    boxShadow: Colors.shadowCard,
    elevation: 3,
  },
  loginBtnPressed: {
    transform: [{ scale: 0.985 }],
    opacity: 0.94,
  },
  loginBtnText: {
    fontSize: Fonts.size.base,
    fontWeight: Fonts.weight.bold,
    color: Colors.textInverse,
  },
  signUpRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    marginTop: 22,
  },
  signUpPrompt: {
    fontSize: Fonts.size.sm,
    color: Colors.textSecondary,
  },
  signUpLink: {
    fontSize: Fonts.size.sm,
    fontWeight: Fonts.weight.bold,
    color: Colors.primary,
  },
});
