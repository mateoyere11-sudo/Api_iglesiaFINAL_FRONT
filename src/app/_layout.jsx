import { Stack } from "expo-router"
import AuthProvider, { useAuth } from "../contexts/AuthProvider"

export default function Layout() {
  return (
    <AuthProvider>
      <NavigateUser />
    </AuthProvider>
  )
}

function NavigateUser() {
  const { isSession, isLoading } = useAuth()

  if (isLoading) return null

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!isSession}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
      <Stack.Protected guard={!isSession}>
        <Stack.Screen name="login" />
      </Stack.Protected>
    </Stack>
  )
}