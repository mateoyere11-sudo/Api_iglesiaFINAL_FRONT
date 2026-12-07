import { Stack } from "expo-router"
import Toast from "react-native-toast-message"   // NUEVO
import AuthProvider from "../contexts/AuthProvider"

export default function Layout() {
  return (
    <AuthProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="login" />
      </Stack>
      <Toast />   {/* NUEVO: va al final, para que quede encima de todo */}
    </AuthProvider>
  )
}
// export default function Layout() {
//   return (
//     <AuthProvider>
//       <NavigateUser />
//     </AuthProvider>
//   );
// }

// function NavigateUser() {
//   const { isSession, isLoading } = useAuth();

//   if (isLoading) return null;

//   return (
//     <Stack screenOptions={{ headerShown: false }}>
//       <Stack.Protected guard={!!isSession}>
//         <Stack.Screen name="(tabs)" />
//       </Stack.Protected>
//       <Stack.Protected guard={!isSession}>
//         <Stack.Screen name="landing" />
//         <Stack.Screen name="login" />
//       </Stack.Protected>
//     </Stack>
//   );
// }
