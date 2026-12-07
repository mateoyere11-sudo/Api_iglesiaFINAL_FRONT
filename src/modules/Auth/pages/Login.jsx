import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    ActivityIndicator,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import Toast from "react-native-toast-message"; // NUEVO
import { useAuth } from "../../../contexts/AuthProvider";
import { colors } from "../../../theme";

export default function LoginUser() {
  const [email, setemail] = useState("");
  const [password, setPassword] = useState("");
  const [cargando, setCargando] = useState(false); // NUEVO
  const { setisSession } = useAuth();
  const urlApi = process.env.EXPO_PUBLIC_URL_API;
  const router = useRouter();

  const accesUser = async () => {
    if (!email || !password) {
      Toast.show({
        type: "info",
        text1: "Faltan datos",
        text2: "Escribe tu correo y contraseña",
      }); // NUEVO
      return;
    }

    setCargando(true); // NUEVO
    try {
      const response = await axios.post(urlApi + "/auth/login", {
        email: email.trim(),
        password,
      });
      console.log("LOGIN:", JSON.stringify(response.data, null, 2));

      const token = response.data.data?.token ?? response.data.token;

      if (!token) {
        Toast.show({ type: "error", text1: "No se pudo iniciar sesión" }); // NUEVO
        return;
      }

      await AsyncStorage.setItem("@session", token);
      setisSession(token);
      Toast.show({ type: "success", text1: "¡Bienvenido!" }); // NUEVO
      router.replace("/"); // NUEVO
    } catch (error) {
      console.error(error.response?.data ?? error.message);
      Toast.show({
        type: "error",
        text1: "No se pudo iniciar sesión",
        text2: error.response?.data?.message ?? "Revisa tu conexión",
      }); // NUEVO
    } finally {
      setCargando(false); // NUEVO
    }
  };

  return (
    <View style={styles.pantalla}>
      <View style={styles.encabezado}>
        <Text style={styles.titulo}>Bienvenido</Text>
        <Text style={styles.subtitulo}>
          Inicia sesión para inscribirte a las misas
        </Text>
      </View>

      <View style={styles.tarjeta}>
        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setemail}
          placeholder="correo@ejemplo.com"
          placeholderTextColor={colors.textSoft}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          editable={!cargando}
        />
        <Text style={styles.label}>Contraseña</Text>
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          placeholder="Contraseña"
          placeholderTextColor={colors.textSoft}
          secureTextEntry
          editable={!cargando}
        />
        <Pressable
          style={[styles.boton, cargando && styles.botonCargando]}
          onPress={accesUser}
          disabled={cargando}
        >
          {cargando ? (
            <ActivityIndicator color={colors.primary} />
          ) : (
            <Text style={styles.botonTexto}>Acceder</Text>
          )}
        </Pressable>

        <Pressable onPress={() => router.replace("/")} disabled={cargando}>
          <Text style={styles.volver}>Volver al inicio</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colors.primary },
  encabezado: { paddingHorizontal: 24, paddingTop: 90, paddingBottom: 32 },
  titulo: {
    fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
    fontSize: 34,
    fontWeight: "700",
    color: colors.white,
    marginBottom: 6,
  },
  subtitulo: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.background,
    opacity: 0.85,
  },
  tarjeta: {
    flex: 1,
    backgroundColor: colors.background,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.primary,
    marginBottom: 6,
  },
  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    fontSize: 15,
    color: colors.text,
    marginBottom: 18,
  },
  boton: {
    backgroundColor: colors.accent,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 4,
  },
  botonCargando: { opacity: 0.7 },
  botonTexto: { fontSize: 16, fontWeight: "700", color: colors.primary },
  volver: {
    textAlign: "center",
    fontSize: 14,
    fontWeight: "600",
    color: colors.textSoft,
    marginTop: 20,
  },
});
