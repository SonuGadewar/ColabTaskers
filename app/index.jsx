import { useAuth } from "@/context/AuthContext";
import { Redirect } from "expo-router";

export default function Index() {
  const { isAuthenticated, isHydrated } = useAuth();

  if (!isHydrated) {
    return null;
  }

  return (
    <Redirect
      href={isAuthenticated ? "/(root)/(tabs)/Home" : "/(auth)/SignIn"}
    />
  );
}
