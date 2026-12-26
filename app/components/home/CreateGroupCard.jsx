import { Colors, Fonts } from "@/constants/GlobalColors";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

const CreateGroupCard = ({ onPress }) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.dashedCard,
        pressed && styles.dashedCardPressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel="Create your first group"
    >
      <View style={styles.iconCircle}>
        <Ionicons name="add" size={24} color={Colors.textSecondary} />
      </View>
      <Text style={styles.label}>Create your first group</Text>
    </Pressable>
  );
};

export default CreateGroupCard;

const styles = StyleSheet.create({
  dashedCard: {
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: Colors.outlineVariant,
    backgroundColor: "transparent",
    padding: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  dashedCardPressed: {
    backgroundColor: "rgba(255, 255, 255, 0.55)",
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.surfaceContainer,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: Fonts.size.base,
    fontWeight: Fonts.weight.medium,
    color: Colors.textSecondary,
  },
});
