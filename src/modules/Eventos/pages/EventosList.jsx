import axios from "axios";
import { useEffect, useState } from "react";
import {
  FlatList,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Toast from "react-native-toast-message";
import EncabezadoPantalla from "../../../components/EncabezadoPantalla";
import { useAuth } from "../../../contexts/AuthProvider";
import { colors } from "../../../theme";
import { InputUser } from "../../users/components/inputUser";
import CardEvent from "../components/CardEvent";

export const EventosList = () => {
  const urlApi = process.env.EXPO_PUBLIC_URL_API;
  const endpoint = urlApi + "/events";

  const [dataList, setDataList] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [visibleModal, setVisibleModal] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [type, setType] = useState("");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState("");

  const [editingId, setEditingId] = useState(null);

  const { isSession } = useAuth();
  const config = { headers: { Authorization: `Bearer ${isSession}` } };

  const getEvents = async () => {
    try {
      setRefreshing(true);
      const response = await axios.get(endpoint, config);
      setDataList(response.data.data ?? []);
    } catch (error) {
      console.error(error.response?.status, error.response?.data);
      Toast.show({
        type: "error",
        text1: "Error al cargar eventos",
        text2: error.response?.data?.message ?? "Revisa tu conexión",
      });
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (isSession) {
      getEvents();
    }
  }, [isSession]);

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setDescription("");
    setEventDate("");
    setType("");
    setLocation("");
    setImage("");
  };

  const openCreateModal = () => {
    resetForm();
    setVisibleModal(true);
  };

  const openEditModal = (item) => {
    setEditingId(item.id);
    setTitle(String(item.title ?? ""));
    setDescription(String(item.description ?? ""));
    setEventDate(String(item.event_date ?? ""));
    setType(String(item.type ?? ""));
    setLocation(String(item.location ?? ""));
    setImage(String(item.image_url ?? item.image ?? ""));
    setVisibleModal(true);
  };

  const closeModal = () => {
    resetForm();
    setVisibleModal(false);
  };

  const validateForm = () => {
    if (!title.trim() || !eventDate.trim()) {
      Toast.show({
        type: "error",
        text1: "Campos incompletos",
        text2: "El título y la fecha son obligatorios",
      });
      return false;
    }
    return true;
  };

  const getBody = () => ({
    title: title.trim(),
    description: description.trim(),
    event_date: eventDate.trim(),
    type: type.trim(),
    location: location.trim(),
    image: image.trim(),
  });

  const deleteEvent = async (id) => {
    try {
      const response = await axios.delete(`${endpoint}/${id}`, config);
      if (response.data.success) {
        getEvents();
        Toast.show({ type: "success", text1: "Evento eliminado" });
      }
    } catch (error) {
      console.error(error.response?.status, error.response?.data);
      Toast.show({
        type: "error",
        text1: "No se pudo eliminar",
        text2: error.response?.data?.message ?? "Revisa tu conexión",
      });
    }
  };

  const createEvent = async () => {
    if (!validateForm()) return;

    try {
      const response = await axios.post(endpoint, getBody(), config);
      if (response.data.success) {
        closeModal();
        getEvents();
        Toast.show({ type: "success", text1: "Evento creado" });
      }
    } catch (error) {
      console.error(error.response?.status, error.response?.data);
      Toast.show({
        type: "error",
        text1: "No se pudo crear el evento",
        text2: error.response?.data?.message ?? "Revisa tu conexión",
      });
    }
  };

  const editEvent = async () => {
    if (!validateForm()) return;

    try {
      const response = await axios.put(
        `${endpoint}/${editingId}`,
        getBody(),
        config,
      );
      if (response.data.success) {
        closeModal();
        getEvents();
        Toast.show({ type: "success", text1: "Evento actualizado" });
      }
    } catch (error) {
      console.error(error.response?.status, error.response?.data);
      Toast.show({
        type: "error",
        text1: "No se pudo actualizar",
        text2: error.response?.data?.message ?? "Revisa tu conexión",
      });
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <FlatList
        data={dataList}
        style={{ flex: 1 }}
        refreshing={refreshing}
        onRefresh={getEvents}
        ListHeaderComponent={
          <EncabezadoPantalla
            titulo="Eventos"
            subtitulo="Lo que viene en tu comunidad"
          />
        }
        contentContainerStyle={{ paddingBottom: 12 }}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <CardEvent
            id={item.id}
            title={item.title}
            description={item.description}
            type={item.type}
            event_date={item.event_date}
            location={item.location}
            image={item.image_url}
            FunctionDelete={deleteEvent}
            FunctionEdit={() => openEditModal(item)}
          />
        )}
      />

      <Pressable style={styles.btnOpenModal} onPress={openCreateModal}>
        <Text style={styles.btnText}>Agregar Evento</Text>
      </Pressable>

      <Modal
        visible={visibleModal}
        animationType="slide"
        onRequestClose={closeModal}
      >
        <View style={{ flex: 1, backgroundColor: colors.background }}>
          <Text style={styles.Modaltitle}>
            {editingId ? "Actualizar evento" : "Agregar evento"}
          </Text>

          <ScrollView
            contentContainerStyle={{ paddingBottom: 40 }}
            keyboardShouldPersistTaps="handled"
          >
            <InputUser name="titulo" onChange={setTitle} value={title} />
            <InputUser
              name="descripcion"
              onChange={setDescription}
              value={description}
            />
            <InputUser
              name="fecha (2026-12-24T18:00:00-05:00)"
              onChange={setEventDate}
              value={eventDate}
            />
            <InputUser name="tipo (ej: misa)" onChange={setType} value={type} />
            <InputUser name="lugar" onChange={setLocation} value={location} />
            <InputUser name="URL de imagen" onChange={setImage} value={image} />

            <View style={styles.containerbtn}>
              <Pressable
                style={styles.btnOpenModal}
                onPress={editingId ? editEvent : createEvent}
              >
                <Text style={styles.btnText}>
                  {editingId ? "Actualizar" : "Guardar"}
                </Text>
              </Pressable>

              <Pressable style={styles.btnOpenModal} onPress={closeModal}>
                <Text style={styles.btnText}>Cancelar</Text>
              </Pressable>
            </View>
          </ScrollView>
          <Toast />
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  btnOpenModal: {
    margin: 10,
    padding: 10,
    backgroundColor: colors.accent,
    borderRadius: 10,
    width: 130,
  },
  btnText: { color: colors.primary, fontWeight: "bold", textAlign: "center" },
  Modaltitle: {
    padding: 15,
    paddingTop: 48,
    textAlign: "center",
    backgroundColor: colors.primary,
    color: colors.white,
    fontSize: 20,
  },
  containerbtn: { flexDirection: "row", justifyContent: "space-around" },
});
