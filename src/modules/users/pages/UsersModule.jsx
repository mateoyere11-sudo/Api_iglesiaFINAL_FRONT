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
import CardUser from "../components/cardUser";
import { InputUser } from "../components/inputUser";

export const Usersmodule = () => {
  const urlApi = process.env.EXPO_PUBLIC_URL_API;
  const [dataList, setDataList] = useState([]);
  const [visibleModal, setVisibleModal] = useState(false);

  const [Username, setUsername] = useState("");
  const [Useremail, setUseremail] = useState("");
  const [Userphone, setUserphone] = useState("");
  const [Userrole, setUserrole] = useState("");
  const [Usepassword, setpassword] = useState("");

  const [editingId, setEditingId] = useState(null);

  const { isSession } = useAuth();
  const config = { headers: { Authorization: `Bearer ${isSession}` } };

  const getUsers = async () => {
    try {
      const response = await axios.get(urlApi + "/users", config);
      setDataList(response.data.data);
    } catch (error) {
      console.error(error.response?.status, error.response?.data);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  const openEditModal = (item) => {
    setEditingId(item.id);
    setUsername(String(item.name ?? ""));
    setUseremail(String(item.email ?? ""));
    setUserphone(String(item.phone ?? ""));
    setUserrole(String(item.role ?? ""));
    setpassword("");
    setVisibleModal(true);
  };

  const closeModal = () => {
    setEditingId(null);
    setUsername("");
    setUseremail("");
    setUserphone("");
    setUserrole("");
    setpassword("");
    setVisibleModal(false);
  };

  const deleteUser = async (id) => {
    try {
      const response = await axios.delete(urlApi + "/users/" + id, config);
      if (response.data.success) {
        getUsers();
        Toast.show({ type: "success", text1: "Usuario eliminado" }); // NUEVO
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

  const createUser = async () => {
    try {
      const response = await axios.post(
        urlApi + "/users",
        {
          name: Username.trim(),
          email: Useremail.trim(),
          password: Usepassword.trim(),
          phone: Userphone.trim(),
          role: Userrole.trim(),
        },
        config,
      );

      if (response.data.success) {
        closeModal();
        getUsers();
        Toast.show({ type: "success", text1: "Usuario creado" }); // NUEVO
      }
    } catch (error) {
      console.error(error.response?.status, error.response?.data);
      Toast.show({
        type: "error",
        text1: "No se pudo crear el usuario",
        text2: error.response?.data?.message ?? "Revisa tu conexión",
      }); // NUEVO
    }
  };

  const editUser = async () => {
    try {
      const body = {
        name: Username.trim(),
        email: Useremail.trim(),
        phone: String(Userphone).trim(),
        role: Userrole.trim(),
      };

      if (Usepassword.trim() !== "") {
        body.password = Usepassword.trim();
      }

      const response = await axios.put(
        urlApi + "/users/" + editingId,
        body,
        config,
      );

      if (response.data.success) {
        closeModal();
        getUsers();
        Toast.show({ type: "success", text1: "Usuario actualizado" }); // NUEVO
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
            titulo="Usuarios"
            subtitulo="Personas de la comunidad"
          />
        } // NUEVO: encabezado azul
        contentContainerStyle={{ paddingBottom: 12 }}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <CardUser
            name={item.name}
            email={item.email}
            phone={item.phone}
            role={item.role}
            id={item.id}
            FunctionDelete={deleteUser}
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
        <Text style={styles.btnText}>Agregar Usuario</Text>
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
            {editingId ? "Actualizar usuario" : "Agregar usuario"}
          </Text>

          <ScrollView
            contentContainerStyle={{ paddingBottom: 40 }}
            keyboardShouldPersistTaps="handled"
          >
            {/* NUEVO */}
            <InputUser name="nombre" onChange={setUsername} value={Username} />
            <InputUser
              name="correo"
              onChange={setUseremail}
              value={Useremail}
            />
            <InputUser
              name={editingId ? "Nueva contraseña (opcional)" : "Contraseña"}
              onChange={setpassword}
              value={Usepassword}
            />
            <InputUser
              name="telefono"
              onChange={setUserphone}
              value={Userphone}
            />
            <InputUser
              name="rol (feligres, administrador)"
              onChange={setUserrole}
              value={Userrole}
            />
            <View style={styles.containerbtn}>
              <Pressable
                style={styles.btnOpenModal}
                onPress={editingId ? editUser : createUser}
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
    margin: 10, // NUEVO: reemplaza position/left/bottom, igual que Eventos y Misas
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
    justifyContent: "center",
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
