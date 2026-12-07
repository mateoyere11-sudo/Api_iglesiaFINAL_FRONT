import { View, Text, StyleSheet, Platform } from "react-native";
import { colors } from "../theme";

export default function EncabezadoPantalla({ titulo, subtitulo }) {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>{titulo}</Text>
      <Text style={styles.subtitulo}>{subtitulo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { 
    backgroundColor: colors.primary,
    paddingHorizontal: 24, 
    paddingTop: 64,
    paddingBottom: 24 
},
  titulo: {
    fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
    fontSize: 30, fontWeight: "700", color: colors.white, marginBottom: 4,
  },
  subtitulo: { 
    fontSize: 14,
    color: colors.background, 
    opacity: 0.8 },
});