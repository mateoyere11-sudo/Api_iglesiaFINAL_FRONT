import { ScrollView } from "react-native";
import { colors } from "../../../theme";
import Cierre from "../components/Cierre";
import Hero from "../components/Hero";
import ProximosEventos from "../components/ProximosEventos";
import QuienesSomos from "../components/QuienesSomos";

export default function Home() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }}>
      <Hero />
      <QuienesSomos />
      <ProximosEventos />
      <Cierre />
    </ScrollView>
  );
}
