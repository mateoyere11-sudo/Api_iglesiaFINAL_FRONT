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
} from "react-native"; // NUEVO: ScrollView
import Toast from "react-native-toast-message"; // NUEVO
import EncabezadoPantalla from "../../../components/EncabezadoPantalla"; // NUEVO
import { useAuth } from "../../../contexts/AuthProvider";
import { colors } from "../../../theme"; // NUEVO
import { InputUser } from "../../users/components/inputUser";
import CardMass from "../components/CardMass";

export const ParroquiaList = () => {
  const urlApi = process.env.EXPO_PUBLIC_URL_API;
  const endpoint = urlApi + "/masses";
  const [dataList, setDataList] = useState([]);
  const [visibleModal, setVisibleModal] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [massDate, setMassDate] = useState("");
  const [location, setLocation] = useState("");
  const [priest, setPriest] = useState("");
  const [intention, setIntention] = useState("");
  const [image, setImage] = useState("");

  const [editingId, setEditingId] = useState(null);

  const { isSession } = useAuth();
  const config = { headers: { Authorization: `Bearer ${isSession}` } };

  const getMasses = async () => {
    try {
      const response = await axios.get(endpoint, config);
      setDataList(response.data.data);
    } catch (error) {
      console.error(error.response?.status, error.response?.data);
    }
  };

  useEffect(() => {
    getMasses();
  }, []);

  const openEditModal = (item) => {
    setEditingId(item.id);
    setTitle(String(item.title ?? ""));
    setDescription(String(item.description ?? ""));
    setMassDate(String(item.mass_date ?? ""));
    setLocation(String(item.location ?? ""));
    setPriest(String(item.priest ?? ""));
    setIntention(String(item.intention ?? ""));
    setImage(String(item.image ?? ""));
    setVisibleModal(true);
  };

  const closeModal = () => {
    setEditingId(null);
    setTitle("");
    setDescription("");
    setMassDate("");
    setLocation("");
    setPriest("");
    setIntention("");
    setImage("");
    setVisibleModal(false);
  };

  // Body listo para procesos Ej: crear

  const getBody = () => ({
    title: title.trim(),
    description: description.trim(),
    mass_date: massDate.trim(),
    location: location.trim(),
    priest: priest.trim(),
    intention: intention.trim(),
    image: image.trim(),
  });

  const deleteMass = async (id) => {
    try {
      const response = await axios.delete(endpoint + "/" + id, config);
      if (response.data.success) {
        getMasses();
        Toast.show({ type: "success", text1: "Misa eliminada" }); // NUEVO
      }
    } catch (error) {
      console.error(error.response?.status, error.response?.data);
      Toast.show({
        type: "error",
        text1: "No se pudo eliminar",
        text2: error.response?.data?.message ?? "Revisa tu conexión",
      }); // NUEVO
    }
  };

  const createMass = async () => {
    try {
      const response = await axios.post(endpoint, getBody(), config);
      if (response.data.success) {
        closeModal();
        getMasses();
        Toast.show({ type: "success", text1: "Misa creada" }); // NUEVO
      }
    } catch (error) {
      console.error(error.response?.status, error.response?.data);
      Toast.show({
        type: "error",
        text1: "No se pudo crear la misa",
        text2: error.response?.data?.message ?? "Revisa tu conexión",
      }); // NUEVO
    }
  };

  const editMass = async () => {
    try {
      const response = await axios.put(
        endpoint + "/" + editingId,
        getBody(),
        config,
      );
      if (response.data.success) {
        closeModal();
        getMasses();
        Toast.show({ type: "success", text1: "Misa actualizada" }); // NUEVO
      }
    } catch (error) {
      console.error(error.response?.status, error.response?.data);
      Toast.show({
        type: "error",
        text1: "No se pudo actualizar",
        text2: error.response?.data?.message ?? "Revisa tu conexión",
      }); // NUEVO
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      {/* NUEVO: fondo */}
      <FlatList
        data={dataList}
        style={{ flex: 1 }}
        ListHeaderComponent={
          <EncabezadoPantalla
            titulo="Misas"
            subtitulo="Acompáñanos en la eucaristía"
          />
        } // NUEVO: encabezado azul
        contentContainerStyle={{ paddingBottom: 12 }}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <CardMass
            id={item.id}
            title={item.title}
            image={item.image}
            mass_date={item.mass_date}
            location={item.location}
            priest={item.priest}
            intention={item.intention}
            FunctionDelete={deleteMass}
            FunctionEdit={() => openEditModal(item)}
          />
        )}
      />

      <Pressable
        style={styles.btnOpenModal}
        onPress={() => {
          closeModal();
          setVisibleModal(true);
        }}
      >
        <Text style={styles.btnText}>Agregar Misa</Text>
      </Pressable>

      <Modal
        visible={visibleModal}
        animationType="slide"
        onRequestClose={closeModal}
      >
        {/* NUEVO: onRequestClose */}
        <View style={{ flex: 1, backgroundColor: colors.background }}>
          {/* NUEVO */}
          <Text style={styles.Modaltitle}>
            {editingId ? "Actualizar misa" : "Agregar misa"}
          </Text>

          <ScrollView
            contentContainerStyle={{ paddingBottom: 40 }}
            keyboardShouldPersistTaps="handled"
          >
            {/* NUEVO */}
            <InputUser name="titulo" onChange={setTitle} value={title} />
            <InputUser
              name="descripcion"
              onChange={setDescription}
              value={description}
            />
            <InputUser
              name="fecha (2026-12-13T08:00:00-05:00)"
              onChange={setMassDate}
              value={massDate}
            />
            <InputUser name="lugar" onChange={setLocation} value={location} />
            <InputUser name="sacerdote" onChange={setPriest} value={priest} />
            <InputUser
              name="intencion"
              onChange={setIntention}
              value={intention}
            />
            <InputUser name="Imagen" onChange={setImage} value={image} />

            <View style={styles.containerbtn}>
              <Pressable
                style={styles.btnOpenModal}
                onPress={editingId ? editMass : createMass}
              >
                <Text style={styles.btnText}>
                  {editingId ? "Actualizar" : "Guardar"}
                </Text>
              </Pressable>

              <Pressable style={styles.btnOpenModal} onPress={closeModal}>
                <Text style={styles.btnText}>Cancelar</Text>
                {/* NUEVO: antes decía "Cerrar" */}
              </Pressable>
            </View>
          </ScrollView>
          <Toast />
          {/* NUEVO: para ver los errores con el modal abierto */}
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  btnOpenModal: {
    margin: 10,
    padding: 10,
    backgroundColor: colors.accent, // NUEVO: antes rojo
    borderRadius: 10,
    width: 130,
  },
  btnText: {
    color: colors.primary, // NUEVO: antes blanco
    fontWeight: "bold",
    textAlign: "center",
  },
  Modaltitle: {
    padding: 15,
    paddingTop: 48, // NUEVO: para no chocar con la barra del celular
    textAlign: "center",
    backgroundColor: colors.primary, // NUEVO: antes rojo
    color: colors.white,
    fontSize: 20,
  },
  containerbtn: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
});
