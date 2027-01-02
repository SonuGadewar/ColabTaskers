import { Colors, Fonts } from "@/constants/GlobalColors";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const PasswordField = ({
  label,
  value,
  onChangeText,
  placeholder,
  visible,
  onToggleVisible,
  isFocused,
  onFocus,
  onBlur,
  hasError = false,
  returnKeyType = "next",
  onSubmitEditing,
}) => (
  <View style={styles.fieldGroup}>
    <Text style={styles.fieldLabel}>{label}</Text>
    <View
      style={[
        styles.inputShell,
        isFocused && styles.inputShellFocused,
        hasError && styles.inputShellError,
      ]}
    >
      <Ionicons
        name="lock-closed-outline"
        size={17}
        color={
          hasError
            ? Colors.danger
            : isFocused
              ? Colors.primary
              : Colors.textMuted
        }
      />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Colors.textMuted}
        secureTextEntry={!visible}
        autoCapitalize="none"
        autoCorrect={false}
        style={styles.input}
        onFocus={onFocus}
        onBlur={onBlur}
        returnKeyType={returnKeyType}
        onSubmitEditing={onSubmitEditing}
      />
      <Pressable
        onPress={onToggleVisible}
        hitSlop={8}
        style={styles.eyeBtn}
        accessibilityRole="button"
        accessibilityLabel={visible ? "Hide password" : "Show password"}
      >
        <Ionicons
          name={visible ? "eye-off-outline" : "eye-outline"}
          size={18}
          color={Colors.textMuted}
        />
      </Pressable>
    </View>
  </View>
);

const ChangePasswordModal = ({ visible, onClose }) => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [focusedField, setFocusedField] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!visible) return;
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setShowCurrent(false);
    setShowNew(false);
    setShowConfirm(false);
    setFocusedField(null);
    setErrorMsg("");
  }, [visible]);

  const passwordsMismatch =
    confirmPassword.length > 0 && newPassword !== confirmPassword;

  const handleSubmit = () => {
    if (!currentPassword) {
      setErrorMsg("Please enter your current password.");
      return;
    }
    if (newPassword.length < 6) {
      setErrorMsg("New password must be at least 6 characters.");
      return;
    }
    if (newPassword === currentPassword) {
      setErrorMsg("New password must be different from your current password.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg("New passwords do not match.");
      return;
    }
    setErrorMsg("");
    onClose();
    Alert.alert(
      "Password Updated",
      "Your password has been updated successfully."
    );
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.backdrop}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <View style={styles.dialog}>
          <Text style={styles.title}>Change Password</Text>
          <Text style={styles.subtitle}>
            Enter your current password and choose a new password.
          </Text>

          <ScrollView
            showsVerticalScrollIndicator={false}
            style={styles.formScroll}
            keyboardShouldPersistTaps="handled"
          >
            <PasswordField
              label="Current Password"
              value={currentPassword}
              onChangeText={(text) => {
                setCurrentPassword(text);
                if (errorMsg) setErrorMsg("");
              }}
              placeholder="Enter current password"
              visible={showCurrent}
              onToggleVisible={() => setShowCurrent((prev) => !prev)}
              isFocused={focusedField === "current"}
              onFocus={() => setFocusedField("current")}
              onBlur={() => setFocusedField(null)}
            />

            <PasswordField
              label="New Password"
              value={newPassword}
              onChangeText={(text) => {
                setNewPassword(text);
                if (errorMsg) setErrorMsg("");
              }}
              placeholder="Minimum 6 characters"
              visible={showNew}
              onToggleVisible={() => setShowNew((prev) => !prev)}
              isFocused={focusedField === "new"}
              onFocus={() => setFocusedField("new")}
              onBlur={() => setFocusedField(null)}
            />

            <PasswordField
              label="Confirm New Password"
              value={confirmPassword}
              onChangeText={(text) => {
                setConfirmPassword(text);
                if (errorMsg) setErrorMsg("");
              }}
              placeholder="Re-enter new password"
              visible={showConfirm}
              onToggleVisible={() => setShowConfirm((prev) => !prev)}
              isFocused={focusedField === "confirm"}
              onFocus={() => setFocusedField("confirm")}
              onBlur={() => setFocusedField(null)}
              hasError={passwordsMismatch}
              returnKeyType="done"
              onSubmitEditing={handleSubmit}
            />

            {Boolean(errorMsg) && (
              <Text style={styles.errorText}>{errorMsg}</Text>
            )}
          </ScrollView>

          <View style={styles.actions}>
            <Pressable onPress={onClose} style={styles.cancelBtn}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </Pressable>
            <Pressable onPress={handleSubmit} style={styles.saveBtn}>
              <Text style={styles.saveBtnText}>Update Password</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default ChangePasswordModal;

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(11, 28, 48, 0.4)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  dialog: {
    width: "100%",
    maxWidth: 400,
    maxHeight: "85%",
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    boxShadow: Colors.fabShadow,
  },
  title: {
    fontSize: Fonts.size.lg,
    fontWeight: Fonts.weight.bold,
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: Fonts.size.sm,
    color: Colors.textSecondary,
    marginTop: 4,
    marginBottom: 14,
  },
  formScroll: {
    flexGrow: 0,
  },
  fieldGroup: {
    marginBottom: 14,
  },
  fieldLabel: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textSecondary,
    marginBottom: 6,
  },
  inputShell: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: Colors.inputBackground,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: Colors.border,
    paddingHorizontal: 12,
    height: 46,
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
    fontSize: Fonts.size.sm,
    color: Colors.textPrimary,
    height: "100%",
  },
  eyeBtn: {
    padding: 4,
  },
  errorText: {
    fontSize: Fonts.size.xs,
    fontWeight: Fonts.weight.medium,
    color: Colors.danger,
    marginBottom: 4,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 14,
  },
  cancelBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: Colors.inputBackground,
  },
  cancelBtnText: {
    fontSize: Fonts.size.sm,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textSecondary,
  },
  saveBtn: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: Colors.primary,
  },
  saveBtnText: {
    fontSize: Fonts.size.sm,
    fontWeight: Fonts.weight.bold,
    color: Colors.textInverse,
  },
});
