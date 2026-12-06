import { useEffect, useState } from 'react';
import { FlatList, Pressable, Text, StyleSheet, View, Modal } from 'react-native';
import axios from 'axios';
import CardUser from '../components/cardUser';
import { InputUser } from '../components/inputUser';
import { useAuth } from '../../../contexts/AuthProvider'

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
      const response = await axios.get(urlApi + '/users', config);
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
      const response = await axios.delete(urlApi + '/users/' + id, config);
      if (response.data.success) {
        getUsers();
      }
    } catch (error) {
      console.error(error.response?.status, error.response?.data);
    }
  };

  const createUser = async () => {
    try {
      const response = await axios.post(urlApi + '/users', {
        name: Username.trim(),
        email: Useremail.trim(),
        password: Usepassword.trim(),
        phone: Userphone.trim(),
        role: Userrole.trim(),
      }, config);

      if (response.data.success) {
        closeModal();
        getUsers();
      }
    } catch (error) {
      console.error(error.response?.status, error.response?.data);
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

      const response = await axios.put(urlApi + '/users/' + editingId, body, config);

      if (response.data.success) {
        closeModal();
        getUsers();
      }
    } catch (error) {
      console.error(error.response?.status, error.response?.data);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={dataList}
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingVertical: 12 }}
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

      <Pressable style={styles.btnOpenModal} onPress={() => { closeModal(); setVisibleModal(true); }}>
        <Text style={styles.btnText}>Agregar Usuario</Text>
      </Pressable>

      <Modal visible={visibleModal} animationType='slide'>
        <Text style={styles.Modaltitle}>{editingId ? "Actualizar usuario" : "Agregar usuario"}</Text>

        <InputUser name="nombre" onChange={setUsername} value={Username} />
        <InputUser name="correo" onChange={setUseremail} value={Useremail} />
        <InputUser
          name={editingId ? "Nueva contraseña (opcional)" : "Contraseña"}
          onChange={setpassword}
          value={Usepassword}
        />
        <InputUser name="telefono" onChange={setUserphone} value={Userphone} />
        <InputUser name="rol (feligres, administrador)" onChange={setUserrole} value={Userrole} />
        <View style={styles.containerbtn}>
          <Pressable style={styles.btnOpenModal} onPress={editingId ? editUser : createUser}>
            <Text style={styles.btnText}>{editingId ? "Actualizar" : "Guardar"}</Text>
          </Pressable>

          <Pressable style={styles.btnOpenModal} onPress={closeModal}>
            <Text style={styles.btnText}>Cerrar</Text>
          </Pressable>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  btnOpenModal: {
    position: 'sticky',
    left: 10,
    bottom: 10,
    padding: 10,
    backgroundColor: '#E50914',
    borderRadius: 10,
    width: 130,
  },
  btnText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    textAlign: 'center'
  },
  Modaltitle: {
    padding: 15,
    justifyContent: 'center',
    textAlign: 'center',
    backgroundColor: '#E50914',
    color: '#FFFFFF',
    fontSize: 20,
  },
  containerbtn: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  }
});