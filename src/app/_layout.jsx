import { Stack } from "expo-router";
import AuthProvider, { useAuth } from "../contexts/AuthProvider";
import Toast from "react-native-toast-message";

export default function Layout() {
  return (
    <AuthProvider>
      <NavigateUser />
      <Toast />
    </AuthProvider>
  );
}

function NavigateUser() {
  const { isSession, isLoading } = useAuth();

  if (isLoading) return null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!isSession}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>

      <Stack.Protected guard={!isSession}>
        <Stack.Screen name="landing" />
        <Stack.Screen name="login" />
      </Stack.Protected>
    </Stack>
  );
}