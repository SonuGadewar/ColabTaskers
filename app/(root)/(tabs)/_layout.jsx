import { Tabs } from "expo-router";

export default function TabLayout() {
    return (
        <Tabs>
            <Tabs.Screen name="Home" options={{ headerShown: false }} />
            <Tabs.Screen name="Groups" options={{ headerShown: false }} />
            <Tabs.Screen name="Lists" options={{ headerShown: false }} />
            <Tabs.Screen name="Settings" options={{ headerShown: false }} />
        </Tabs>
    );
}