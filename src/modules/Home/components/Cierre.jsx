import AsyncStorage from "@react-native-async-storage/async-storage"; // NUEVO
import { useRouter } from "expo-router";
import { Platform, StyleSheet, Text, View } from "react-native";
import Toast from "react-native-toast-message"; // NUEVO
import Boton from "../../../components/Boton";
import { useAuth } from "../../../contexts/AuthProvider"; // NUEVO
import { colors } from "../../../theme";

export default function Cierre() {
  const router = useRouter();
  const { isSession, setisSession } = useAuth(); // NUEVO

  // NUEVO: misma lógica de cierre de sesión que tenía el Home original
  const logout = async () => {
    await AsyncStorage.removeItem("@session");
    setisSession(null);
    Toast.show({ type: "success", text1: "Sesión cerrada" });
  };

  return (
    <View>
      <View style={styles.bloque}>
        {isSession ? (
          <>
            <Text style={styles.titulo}>Gracias por ser parte</Text>
            <Text style={styles.texto}>
              Ya iniciaste sesión. Puedes inscribirte a las misas y estar al
              tanto de los eventos.
            </Text>
            <Boton texto="Cerrar sesión" onPress={logout} />
          </>
        ) : (
          <>
            <Text style={styles.titulo}>Haz parte de la comunidad</Text>
            <Text style={styles.texto}>
              Inicia sesión para estar al tanto de los eventos y no perderte
              nada.
            </Text>
            <Boton
              texto="Iniciar sesión"
              onPress={() => router.push("/login")}
            />
          </>
        )}
      </View>
      <Text style={styles.pie}>© 2026 Red de Parroquias</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bloque: {
    backgroundColor: colors.primary,
    borderRadius: 18,
    marginHorizontal: 24,
    marginTop: 36,
    padding: 24,
  },
  titulo: {
    fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
    fontSize: 24,
    fontWeight: "700",
    color: colors.white,
    marginBottom: 8,
  },
  texto: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.background,
    opacity: 0.85,
    marginBottom: 20,
  },
  pie: {
    textAlign: "center",
    fontSize: 12,
    color: colors.textSoft,
    paddingVertical: 28,
  },
});
