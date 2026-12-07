import { View, Text, StyleSheet } from "react-native";
import { colors } from "../../../theme";
import { formatearFecha } from "../../../utils/fechas";

export default function EventoCard({ evento }) {
  const { dia, mes, hora } = formatearFecha(evento.event_date);

  return (
    <View style={styles.fila}>
      <View style={styles.fecha}>
        <Text style={styles.dia}>{dia}</Text>
        <Text style={styles.mes}>{mes}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.titulo}>{evento.title}</Text>
        <Text style={styles.lugar}>
          {evento.location} · {hora}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fila: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.background, // NUEVO: antes colors.border, que ya no existe
  },
  fecha: {
    width: 54,
    alignItems: "center",
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 8,
  },
  dia: { fontSize: 20, fontWeight: "700", color: colors.white },
  mes: { fontSize: 11, fontWeight: "600", color: colors.accent },
  titulo: { fontSize: 15, fontWeight: "700", color: colors.primary },
  lugar: { fontSize: 13, color: colors.textSoft, marginTop: 2 },
});