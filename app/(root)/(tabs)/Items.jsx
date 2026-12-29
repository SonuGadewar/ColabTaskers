import { Colors, Fonts } from "@/constants/GlobalColors";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Items = () => {
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.content}>
        <Text style={styles.title}>Items</Text>
        <Text style={styles.subtitle}>
          Reusable items with name, quantity type, and category will live here.
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default Items;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  title: {
    fontSize: Fonts.size.xl,
    fontWeight: Fonts.weight.bold,
    color: Colors.textPrimary,
  },
  subtitle: {
    marginTop: 8,
    fontSize: Fonts.size.sm,
    color: Colors.textSecondary,
  },
});
