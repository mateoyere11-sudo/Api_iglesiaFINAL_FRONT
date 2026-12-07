import { useRouter } from "expo-router";
import { Platform, StyleSheet, Text, View } from "react-native";
import Boton from "../../../components/Boton";
import { colors } from "../../../theme";

export default function Hero() {
  const router = useRouter();

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Encuentra tu lugar en la comunidad</Text>
      <Text style={styles.subtitulo}>
        Descubre las parroquias de tu ciudad, sus horarios y los eventos que se
        vienen.
      </Text>
      <Boton
        texto="Encuentra tu parroquia"
        onPress={() => router.push("/parroquias")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingTop: 72,
    paddingBottom: 40,
  },
  titulo: {
    fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
    fontSize: 34,
    lineHeight: 40,
    fontWeight: "700",
    color: colors.white,
    marginBottom: 14,
  },
  subtitulo: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.background,
    opacity: 0.85,
    marginBottom: 24,
  },
});
