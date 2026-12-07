import axios from "axios";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import TitutloSeccion from "../../../components/TitutloSeccion";
import { useAuth } from "../../../contexts/AuthProvider";
import { colors } from "../../../theme";
import EventoCard from "./EventosCard";

export default function ProximosEventos() {
  const router = useRouter();
  const urlApi = process.env.EXPO_PUBLIC_URL_API;
  const { isSession } = useAuth();
  const [eventos, setEventos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);

  // Pide los eventos a la API. El token solo se manda si hay sesión.
  const getEventos = async () => {
    try {
      const config = isSession
        ? { headers: { Authorization: `Bearer ${isSession}` } }
        : {};
      const response = await axios.get(urlApi + "/events", config);
      setEventos(response.data.data);
      setError(false);
    } catch (e) {
      console.error(e.response?.status, e.response?.data);
      setError(true);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    getEventos();
  }, [isSession]);

  // Solo activos, que no hayan pasado, ordenados por fecha, máximo 3
  const proximos = eventos
    .filter((e) => e.is_active !== false)
    .filter((e) => new Date(e.event_date) >= new Date())
    .sort((a, b) => new Date(a.event_date) - new Date(b.event_date))
    .slice(0, 3);

  return (
    <View style={styles.contenedor}>
      <View style={styles.encabezado}>
        <TitutloSeccion>Próximos eventos</TitutloSeccion>
        <TouchableOpacity onPress={() => router.push("/eventos")}>
          <Text style={styles.verTodos}>Ver todos</Text>
        </TouchableOpacity>
      </View>

      {cargando ? (
        <Text style={styles.mensaje}>Cargando eventos...</Text>
      ) : error ? (
        <Text style={styles.mensaje}>No se pudieron cargar los eventos.</Text>
      ) : proximos.length === 0 ? (
        <Text style={styles.mensaje}>Aún no hay eventos próximos.</Text>
      ) : (
        proximos.map((e) => <EventoCard key={e.id} evento={e} />)
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { paddingHorizontal: 24, paddingTop: 32 },
  encabezado: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
  },
  verTodos: { fontSize: 13, fontWeight: "700", color: colors.accent },
  mensaje: { fontSize: 14, color: colors.textSoft, paddingVertical: 12 },
});
