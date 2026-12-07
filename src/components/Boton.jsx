import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { colors } from "../theme";

export default function Boton({ texto, onPress, style }) {
  return (
    <TouchableOpacity
      style={[styles.boton, style]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <Text style={styles.texto}>{texto}</Text>
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  boton: {
    backgroundColor: colors.accent,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 10,
    alignSelf: "flex-start",
  },
  texto: {
    color: colors.primary,
    fontsize: 15,
    fontWeight: "700",
  },
});
