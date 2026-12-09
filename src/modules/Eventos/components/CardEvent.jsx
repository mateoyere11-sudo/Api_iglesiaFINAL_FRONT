import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../../../theme";

const formatDate = (dateValue) => {
  if (!dateValue) return "Sin fecha";
  const parsed = new Date(dateValue);
  if (Number.isNaN(parsed.getTime())) return String(dateValue);
  return parsed.toLocaleString("es-CO");
};

export default function CardEvent({
  id,
  title,
  description,
  type,
  event_date,
  location,
  image,
  FunctionDelete,
  FunctionEdit,
}) {
  const hasImage = Boolean(image?.trim());

  return (
    <View style={styles.container}>
      <View style={styles.cardP}>
        {hasImage && (
          <Image
            source={{ uri: image }}
            style={styles.image}
            resizeMode="cover"
          />
        )}

        <View style={styles.info}>
          <Text style={styles.title}>{title}</Text>
          {Boolean(description?.trim()) && (
            <Text style={styles.text}>{description}</Text>
          )}
          {Boolean(type?.trim()) && (
            <Text style={styles.text}>Tipo: {type}</Text>
          )}
          <Text style={styles.text}>Fecha: {formatDate(event_date)}</Text>
          {Boolean(location?.trim()) && (
            <Text style={styles.text}>Ubicación: {location}</Text>
          )}
        </View>

        <View style={styles.buttons}>
          <Pressable style={styles.editbtn} onPress={FunctionEdit}>
            <Text style={styles.btnText}>Editar</Text>
          </Pressable>

          <Pressable
            style={styles.deletebtn}
            onPress={() => FunctionDelete(id)}
          >
            <Text style={styles.btnText}>Eliminar</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginHorizontal: 20, marginVertical: 8 },
  cardP: {
    backgroundColor: colors.white,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.accent,
  },
  info: { margin: 10, gap: 8 },
  title: { fontSize: 18, fontWeight: "700", color: colors.primary },
  text: { color: colors.textSoft, fontSize: 14, lineHeight: 20 },
  buttons: { flexDirection: "row", justifyContent: "flex-end", gap: 10 },
  editbtn: {
    backgroundColor: colors.primary,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 999,
  },
  deletebtn: {
    backgroundColor: colors.textSoft,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 999,
  },
  btnText: { color: colors.white, fontWeight: "600" },
  image: { height: 180, width: "100%", borderRadius: 12 },
});
