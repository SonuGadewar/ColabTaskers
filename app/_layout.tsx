import { AuthProvider } from "@/context/AuthContext";
import { GroupsProvider } from "@/context/GroupsContext";
import { ItemsProvider } from "@/context/ItemsContext";
import { TasksProvider } from "@/context/TasksContext";
import { TemplatesProvider } from "@/context/TemplatesContext";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <AuthProvider>
      <GroupsProvider>
        <TemplatesProvider>
          <TasksProvider>
            <ItemsProvider>
              <Stack screenOptions={{ headerShown: false }} />
            </ItemsProvider>
          </TasksProvider>
        </TemplatesProvider>
      </GroupsProvider>
    </AuthProvider>
  );
}
