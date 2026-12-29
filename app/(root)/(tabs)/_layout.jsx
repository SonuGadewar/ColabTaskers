import { Colors, Fonts } from "@/constants/GlobalColors";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const CenterTaskTabButton = ({
  onPress,
  onLongPress,
  accessibilityState,
  accessibilityLabel,
  testID,
}) => {
  const isSelected = Boolean(accessibilityState?.selected);

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      accessibilityRole="button"
      accessibilityState={accessibilityState}
      accessibilityLabel={accessibilityLabel || "Tasks"}
      testID={testID}
      style={({ pressed }) => [
        styles.centerSlot,
        pressed && styles.centerSlotPressed,
      ]}
    >
      <View
        style={[styles.centerCircle, isSelected && styles.centerCircleActive]}
      >
        <Ionicons
          name={isSelected ? "checkmark-done" : "checkmark-done-outline"}
          size={26}
          color={Colors.textInverse}
        />
      </View>
      <Text
        style={[styles.centerLabel, isSelected && styles.centerLabelActive]}
        numberOfLines={1}
      >
        Tasks
      </Text>
    </Pressable>
  );
};

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, 8);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textMuted,
        tabBarStyle: {
          height: 60 + bottomPadding,
          paddingTop: 6,
          paddingBottom: bottomPadding,
          backgroundColor: Colors.surface,
          borderTopColor: Colors.border,
          borderTopWidth: 1,
          overflow: "visible",
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: Fonts.weight.medium,
        },
      }}
    >
      <Tabs.Screen
        name="Home"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="Groups"
        options={{
          title: "Groups",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="people" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="Tasks"
        options={{
          title: "Tasks",
          tabBarButton: (props) => <CenterTaskTabButton {...props} />,
        }}
      />
      <Tabs.Screen
        name="Items"
        options={{
          title: "Items",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="Settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  centerSlot: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    overflow: "visible",
  },
  centerSlotPressed: {
    transform: [{ scale: 0.94 }],
  },
  centerCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    marginTop: -22,
    backgroundColor: Colors.primary,
    borderWidth: 4,
    borderColor: Colors.surface,
    alignItems: "center",
    justifyContent: "center",
    boxShadow: Colors.fabShadow,
    elevation: 6,
  },
  centerCircleActive: {
    backgroundColor: "#1D4ED8",
  },
  centerLabel: {
    marginTop: 2,
    fontSize: 11,
    fontWeight: Fonts.weight.semibold,
    color: Colors.textMuted,
  },
  centerLabelActive: {
    color: Colors.primary,
    fontWeight: Fonts.weight.bold,
  },
});
