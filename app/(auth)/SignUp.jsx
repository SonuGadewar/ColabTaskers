import { Colors, Fonts } from "@/constants/GlobalColors";
import { useAuth } from "@/context/AuthContext";
import { useKeyboardInset } from "@/hooks/useKeyboardInset";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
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

const STEPS = [
  { id: "email", label: "Email" },
  { id: "otp", label: "Verify" },
  { id: "details", label: "Profile" },
];

const OTP_LENGTH = 6;
const RESEND_COOLDOWN_SEC = 30;

const SignUp = () => {
  const { signUp } = useAuth();
  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [resendTimer, setResendTimer] = useState(0);

  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [focusedField, setFocusedField] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const otpInputRef = useRef(null);
  const scrollViewRef = useRef(null);
  const { keyboardHeight, isKeyboardVisible } = useKeyboardInset();

  useEffect(() => {
    if (isKeyboardVisible) {
      const timer = setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [isKeyboardVisible, step]);

  const handleFieldFocus = (fieldName) => {
    setFocusedField(fieldName);
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 80);
  };

  useEffect(() => {
    if (step !== "otp" || resendTimer <= 0) return;
    const timer = setTimeout(() => {
      setResendTimer((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearTimeout(timer);
  }, [step, resendTimer]);

  const stepIndex = STEPS.findIndex((s) => s.id === step);

  const handleSendOtp = () => {
    const trimmedEmail = email.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!isValidEmail) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    setEmail(trimmedEmail);
    setErrorMsg("");
    setOtp("");
    setResendTimer(RESEND_COOLDOWN_SEC);
    setStep("otp");
  };

  const handleResendOtp = () => {
    if (resendTimer > 0) return;
    setOtp("");
    setErrorMsg("");
    setResendTimer(RESEND_COOLDOWN_SEC);
  };

  const handleOtpChange = (value) => {
    const digits = value.replace(/[^0-9]/g, "").slice(0, OTP_LENGTH);
    setOtp(digits);
    if (errorMsg) setErrorMsg("");
  };

  const handleVerifyOtp = () => {
    if (otp.length < OTP_LENGTH) {
      setErrorMsg("Enter the 6-digit verification code.");
      return;
    }
    setErrorMsg("");
    setStep("details");
  };

  const handleCompleteSignUp = () => {
    if (!fullName.trim()) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }
    setErrorMsg("");
    signUp({ name: fullName, email });
    router.replace("/(root)/(tabs)/Home");
  };

  const passwordsMismatch =
    confirmPassword.length > 0 && password !== confirmPassword;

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
          {/* Compact Brand Header */}
          <View style={styles.brandSection}>
            <View style={styles.logoTile}>
              <Image
                source={require("../../assets/images/colaboration.png")}
                resizeMode="contain"
                style={styles.logoImg}
              />
            </View>
            <Text style={styles.appTitle}>Colab Taskers</Text>
          </View>

          {/* Step Indicator */}
          <View style={styles.stepperRow}>
            {STEPS.map((item, idx) => {
              const isDone = idx < stepIndex;
              const isCurrent = idx === stepIndex;
              return (
                <View key={item.id} style={styles.stepWrapper}>
                  <View style={styles.stepNode}>
                    <View
                      style={[
                        styles.stepDot,
                        isCurrent && styles.stepDotCurrent,
                        isDone && styles.stepDotDone,
                      ]}
                    >
                      {isDone ? (
                        <Ionicons
                          name="checkmark"
                          size={13}
                          color={Colors.textInverse}
                        />
                      ) : (
                        <Text
                          style={[
                            styles.stepNumber,
                            (isCurrent || isDone) && styles.stepNumberActive,
                          ]}
                        >
                          {idx + 1}
                        </Text>
                      )}
                    </View>
                    <Text
                      style={[
                        styles.stepLabel,
                        isCurrent && styles.stepLabelActive,
                      ]}
                    >
                      {item.label}
                    </Text>
                  </View>

                  {idx < STEPS.length - 1 && (
                    <View
                      style={[
                        styles.stepConnector,
                        isDone && styles.stepConnectorDone,
                      ]}
                    />
                  )}
                </View>
              );
            })}
          </View>

          {/* Main Card */}
          <View style={styles.card}>
            {step === "email" && (
              <>
                <Text style={styles.cardTitle}>Create account</Text>
                <Text style={styles.cardSubtitle}>
                  {"Enter your email and we'll send a 6-digit verification code."}
                </Text>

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
                      onChangeText={(text) => {
                        setEmail(text);
                        if (errorMsg) setErrorMsg("");
                      }}
                      onFocus={() => handleFieldFocus("email")}
                      onBlur={() => setFocusedField(null)}
                      returnKeyType="done"
                      onSubmitEditing={handleSendOtp}
                    />
                  </View>
                </View>

                {Boolean(errorMsg) && (
                  <Text style={styles.errorText}>{errorMsg}</Text>
                )}

                <Pressable
                  onPress={handleSendOtp}
                  style={({ pressed }) => [
                    styles.primaryBtn,
                    pressed && styles.primaryBtnPressed,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel="Send verification code"
                >
                  <Text style={styles.primaryBtnText}>Send Code</Text>
                  <Ionicons
                    name="arrow-forward"
                    size={18}
                    color={Colors.textInverse}
                  />
                </Pressable>
              </>
            )}

            {step === "otp" && (
              <>
                <Text style={styles.cardTitle}>Verify your email</Text>
                <Text style={styles.cardSubtitle}>
                  Enter the 6-digit code sent to{" "}
                  <Text style={styles.emailHighlight}>{email}</Text>
                </Text>

                <Pressable
                  onPress={() => {
                    setErrorMsg("");
                    setStep("email");
                  }}
                  style={styles.changeEmailBtn}
                  accessibilityRole="button"
                >
                  <Ionicons
                    name="pencil-outline"
                    size={13}
                    color={Colors.primary}
                  />
                  <Text style={styles.changeEmailText}>Change email</Text>
                </Pressable>

                {/* 6-box OTP Input */}
                <Pressable
                  onPress={() => otpInputRef.current?.focus()}
                  style={styles.otpBoxesRow}
                  accessibilityRole="none"
                >
                  {Array.from({ length: OTP_LENGTH }).map((_, index) => {
                    const digit = otp[index] || "";
                    const isActive =
                      focusedField === "otp" &&
                      (otp.length === index ||
                        (otp.length === OTP_LENGTH &&
                          index === OTP_LENGTH - 1));
                    return (
                      <View
                        key={index}
                        style={[
                          styles.otpBox,
                          Boolean(digit) && styles.otpBoxFilled,
                          isActive && styles.otpBoxActive,
                        ]}
                      >
                        <Text style={styles.otpDigitText}>{digit}</Text>
                      </View>
                    );
                  })}
                  <TextInput
                    ref={otpInputRef}
                    value={otp}
                    onChangeText={handleOtpChange}
                    keyboardType="number-pad"
                    textContentType="oneTimeCode"
                    autoComplete="one-time-code"
                    maxLength={OTP_LENGTH}
                    autoFocus
                    onFocus={() => handleFieldFocus("otp")}
                    onBlur={() => setFocusedField(null)}
                    style={styles.hiddenOtpInput}
                    caretHidden
                  />
                </Pressable>

                {Boolean(errorMsg) && (
                  <Text style={styles.errorText}>{errorMsg}</Text>
                )}

                <View style={styles.resendRow}>
                  <Text style={styles.resendPrompt}>
                    {"Didn't receive the code?"}
                  </Text>
                  <Pressable
                    onPress={handleResendOtp}
                    disabled={resendTimer > 0}
                    hitSlop={8}
                    accessibilityRole="button"
                  >
                    <Text
                      style={[
                        styles.resendLink,
                        resendTimer > 0 && styles.resendLinkDisabled,
                      ]}
                    >
                      {resendTimer > 0
                        ? `Resend in ${resendTimer}s`
                        : "Resend code"}
                    </Text>
                  </Pressable>
                </View>

                <Pressable
                  onPress={handleVerifyOtp}
                  style={({ pressed }) => [
                    styles.primaryBtn,
                    otp.length < OTP_LENGTH && styles.primaryBtnMuted,
                    pressed && styles.primaryBtnPressed,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel="Verify code"
                >
                  <Text style={styles.primaryBtnText}>Verify Code</Text>
                  <Ionicons
                    name="checkmark-circle-outline"
                    size={18}
                    color={Colors.textInverse}
                  />
                </Pressable>
              </>
            )}

            {step === "details" && (
              <>
                <View style={styles.verifiedPill}>
                  <Ionicons
                    name="checkmark-circle"
                    size={15}
                    color="#059669"
                  />
                  <Text style={styles.verifiedPillText} numberOfLines={1}>
                    Verified · {email}
                  </Text>
                </View>

                <Text style={styles.cardTitle}>Finish your profile</Text>
                <Text style={styles.cardSubtitle}>
                  Add your name and set a password to get started.
                </Text>

                <ScrollView
                  style={[
                    styles.detailsScroll,
                    isKeyboardVisible && styles.detailsScrollKeyboard,
                  ]}
                  contentContainerStyle={styles.detailsScrollContent}
                  nestedScrollEnabled
                  showsVerticalScrollIndicator={false}
                  keyboardShouldPersistTaps="handled"
                >
                  {/* Full Name */}
                <View style={styles.fieldGroup}>
                  <Text style={styles.fieldLabel}>Full Name</Text>
                  <View
                    style={[
                      styles.inputShell,
                      focusedField === "name" && styles.inputShellFocused,
                    ]}
                  >
                    <Ionicons
                      name="person-outline"
                      size={18}
                      color={
                        focusedField === "name"
                          ? Colors.primary
                          : Colors.textMuted
                      }
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="e.g. Sonu Gadewar"
                      placeholderTextColor={Colors.textMuted}
                      autoCapitalize="words"
                      textContentType="name"
                      autoComplete="name"
                      value={fullName}
                      onChangeText={(text) => {
                        setFullName(text);
                        if (errorMsg) setErrorMsg("");
                      }}
                      onFocus={() => handleFieldFocus("name")}
                      onBlur={() => setFocusedField(null)}
                      returnKeyType="next"
                    />
                  </View>
                </View>

                {/* Password */}
                <View style={styles.fieldGroup}>
                  <Text style={styles.fieldLabel}>Password</Text>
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
                      placeholder="Minimum 6 characters"
                      placeholderTextColor={Colors.textMuted}
                      autoCapitalize="none"
                      autoCorrect={false}
                      secureTextEntry={!showPassword}
                      textContentType="newPassword"
                      value={password}
                      onChangeText={(text) => {
                        setPassword(text);
                        if (errorMsg) setErrorMsg("");
                      }}
                      onFocus={() => handleFieldFocus("password")}
                      onBlur={() => setFocusedField(null)}
                      returnKeyType="next"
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

                {/* Confirm Password */}
                <View style={styles.fieldGroup}>
                  <Text style={styles.fieldLabel}>Confirm Password</Text>
                  <View
                    style={[
                      styles.inputShell,
                      focusedField === "confirm" && styles.inputShellFocused,
                      passwordsMismatch && styles.inputShellError,
                    ]}
                  >
                    <Ionicons
                      name="shield-checkmark-outline"
                      size={18}
                      color={
                        passwordsMismatch
                          ? Colors.danger
                          : focusedField === "confirm"
                            ? Colors.primary
                            : Colors.textMuted
                      }
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="Re-enter your password"
                      placeholderTextColor={Colors.textMuted}
                      autoCapitalize="none"
                      autoCorrect={false}
                      secureTextEntry={!showConfirmPassword}
                      textContentType="newPassword"
                      value={confirmPassword}
                      onChangeText={(text) => {
                        setConfirmPassword(text);
                        if (errorMsg) setErrorMsg("");
                      }}
                      onFocus={() => handleFieldFocus("confirm")}
                      onBlur={() => setFocusedField(null)}
                      returnKeyType="done"
                      onSubmitEditing={handleCompleteSignUp}
                    />
                    <Pressable
                      onPress={() => setShowConfirmPassword((prev) => !prev)}
                      hitSlop={8}
                      style={styles.eyeBtn}
                      accessibilityRole="button"
                      accessibilityLabel={
                        showConfirmPassword ? "Hide password" : "Show password"
                      }
                    >
                      <Ionicons
                        name={
                          showConfirmPassword
                            ? "eye-off-outline"
                            : "eye-outline"
                        }
                        size={19}
                        color={Colors.textMuted}
                      />
                    </Pressable>
                  </View>
                </View>

                {Boolean(errorMsg) && (
                  <Text style={styles.errorText}>{errorMsg}</Text>
                )}

                <Pressable
                  onPress={handleCompleteSignUp}
                  style={({ pressed }) => [
                    styles.primaryBtn,
                    pressed && styles.primaryBtnPressed,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel="Create Account"
                >
                  <Text style={styles.primaryBtnText}>Create Account</Text>
                  <Ionicons
                    name="arrow-forward"
                    size={18}
                    color={Colors.textInverse}
                  />
                </Pressable>
                </ScrollView>
              </>
            )}
          </View>

          {/* Footer Link */}
          <View style={styles.signInRow}>
            <Text style={styles.signInPrompt}>Already have an account?</Text>
            <Pressable
              onPress={() => router.replace("/(auth)/SignIn")}
              hitSlop={8}
              accessibilityRole="button"
            >
              <Text style={styles.signInLink}>Sign In</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignUp;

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
    paddingVertical: 24,
  },
  scrollContentKeyboard: {
    justifyContent: "flex-start",
    paddingTop: 12,
  },
  brandSection: {
    alignItems: "center",
    marginBottom: 18,
  },
  logoTile: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    alignItems: "center",
    justifyContent: "center",
    boxShadow: Colors.shadowCard,
    elevation: 3,
    marginBottom: 10,
  },
  logoImg: {
    width: 48,
    height: 48,
  },
  appTitle: {
    fontSize: Fonts.size.xl,
    fontWeight: Fonts.weight.bold,
    color: Colors.textPrimary,
    letterSpacing: -0.3,
  },
  stepperRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    maxWidth: 320,
    width: "100%",
    alignSelf: "center",
    marginBottom: 18,
  },
  stepWrapper: {
    flexDirection: "row",
    alignItems: "center",
  },
  stepNode: {
    alignItems: "center",
    gap: 4,
  },
  stepDot: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: Colors.surface,
    borderWidth: 1.5,
    borderColor: Colors.outlineVariant,
    alignItems: "center",
    justifyContent: "center",
  },
  stepDotCurrent: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  stepDotDone: {
    backgroundColor: "#059669",
    borderColor: "#059669",
  },
  stepNumber: {
    fontSize: 12,
    fontWeight: Fonts.weight.bold,
    color: Colors.textMuted,
  },
  stepNumberActive: {
    color: Colors.textInverse,
  },
  stepLabel: {
    fontSize: 11,
    fontWeight: Fonts.weight.medium,
    color: Colors.textMuted,
  },
  stepLabelActive: {
    color: Colors.primary,
    fontWeight: Fonts.weight.bold,
  },
  stepConnector: {
    width: 44,
    height: 2,
    backgroundColor: Colors.outlineVariant,
    marginHorizontal: 8,
    marginBottom: 16,
    borderRadius: 1,
  },
  stepConnectorDone: {
    backgroundColor: "#059669",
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
    marginBottom: 18,
    lineHeight: 20,
  },
  detailsScroll: {
    flexGrow: 0,
    maxHeight: 380,
  },
  detailsScrollKeyboard: {
    maxHeight: 260,
  },
  detailsScrollContent: {
    paddingBottom: 4,
  },
  emailHighlight: {
    fontWeight: Fonts.weight.semibold,
    color: Colors.textPrimary,
  },
  changeEmailBtn: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 5,
    marginTop: -10,
    marginBottom: 18,
  },
  changeEmailText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.semibold,
    color: Colors.primary,
  },
  fieldGroup: {
    marginBottom: 15,
  },
  fieldLabel: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textSecondary,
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
  inputShellError: {
    borderColor: Colors.danger,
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
  otpBoxesRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 16,
    position: "relative",
  },
  otpBox: {
    flex: 1,
    height: 52,
    borderRadius: 12,
    backgroundColor: Colors.inputBackground,
    borderWidth: 1.5,
    borderColor: Colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  otpBoxFilled: {
    backgroundColor: Colors.surface,
    borderColor: Colors.outlineVariant,
  },
  otpBoxActive: {
    backgroundColor: Colors.surface,
    borderColor: Colors.primary,
  },
  otpDigitText: {
    fontSize: 20,
    fontWeight: Fonts.weight.bold,
    color: Colors.textPrimary,
  },
  hiddenOtpInput: {
    position: "absolute",
    inset: 0,
    opacity: 0.01,
  },
  resendRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginBottom: 18,
  },
  resendPrompt: {
    fontSize: Fonts.size.xs,
    color: Colors.textSecondary,
  },
  resendLink: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.bold,
    color: Colors.primary,
  },
  resendLinkDisabled: {
    color: Colors.textMuted,
  },
  verifiedPill: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    backgroundColor: "#D1FAE5",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 9999,
    marginBottom: 12,
    maxWidth: "100%",
  },
  verifiedPillText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.semibold,
    color: "#065F46",
    flexShrink: 1,
  },
  errorText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.medium,
    color: Colors.danger,
    marginBottom: 12,
  },
  primaryBtn: {
    marginTop: 4,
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
  primaryBtnMuted: {
    opacity: 0.65,
  },
  primaryBtnPressed: {
    transform: [{ scale: 0.985 }],
    opacity: 0.94,
  },
  primaryBtnText: {
    fontSize: Fonts.size.base,
    fontWeight: Fonts.weight.bold,
    color: Colors.textInverse,
  },
  signInRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    marginTop: 22,
  },
  signInPrompt: {
    fontSize: Fonts.size.sm,
    color: Colors.textSecondary,
  },
  signInLink: {
    fontSize: Fonts.size.sm,
    fontWeight: Fonts.weight.bold,
    color: Colors.primary,
  },
});
