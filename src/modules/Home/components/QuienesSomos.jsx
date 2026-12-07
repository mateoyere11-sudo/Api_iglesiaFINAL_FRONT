import { StyleSheet, Text, View } from "react-native";
import TituloSeccion from "../../../components/TitutloSeccion";
import {colors} from '../../../theme'

export default function QuienesSomos() {
  return (
    <View style={styles.contenedor}>
      <TituloSeccion>Quienes Somos</TituloSeccion>
      <Text style={styles.texto}>
        Reunimos en un solo lugar a las parroquias de la región. Aquí puedes
        conocer cada comunidad, enterarte de sus actividades y mantenerte cerca
        de los tuyos.
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  contenedor: {
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  texto: {
    fontSize: 15,
    lineHeight: 24,
    color: colors.textSoft,
  },
});
