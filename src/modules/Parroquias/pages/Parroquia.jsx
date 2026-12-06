import { useEffect, useState } from 'react';
import { FlatList, Pressable, Text, StyleSheet, View, Modal } from 'react-native';
import axios from 'axios';
import CardMass from '../components/CardMass';
import { InputUser } from '../../users/components/inputUser';
import { useAuth } from '../../../contexts/AuthProvider';

export const ParroquiaList = () => {
  const urlApi = process.env.EXPO_PUBLIC_URL_API;
  const endpoint = urlApi + '/masses';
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
      const response = await axios.delete(endpoint + '/' + id, config);
      if (response.data.success) getMasses();
    } catch (error) {
      console.error(error.response?.status, error.response?.data);
    }
  };

  const createMass = async () => {
    try {
      const response = await axios.post(endpoint, getBody(), config);
      if (response.data.success) {
        closeModal();
        getMasses();
      }
    } catch (error) {
      console.error(error.response?.status, error.response?.data);
    }
  };

  const editMass = async () => {
    try {
      const response = await axios.put(endpoint + '/' + editingId, getBody(), config);
      if (response.data.success) {
        closeModal();
        getMasses();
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
          <CardMass
            id={item.id}
            title={item.title}
            image={item.image_url} 
            mass_date={item.mass_date}
            location={item.location}
            priest={item.priest}
            intention={item.intention}
            FunctionDelete={deleteMass}
            FunctionEdit={() => openEditModal(item)}
          />
        )}
      />

      <Pressable style={styles.btnOpenModal} onPress={() => { closeModal(); setVisibleModal(true); }}>
        <Text style={styles.btnText}>Agregar Misa</Text>
      </Pressable>

      <Modal visible={visibleModal} animationType='slide'>
        <Text style={styles.Modaltitle}>{editingId ? "Actualizar misa" : "Agregar misa"}</Text>

        <InputUser name="titulo" onChange={setTitle} value={title} />
        <InputUser name="descripcion" onChange={setDescription} value={description} />
        <InputUser name="fecha (2026-12-13T08:00:00-05:00)" onChange={setMassDate} value={massDate} />
        <InputUser name="lugar" onChange={setLocation} value={location} />
        <InputUser name="sacerdote" onChange={setPriest} value={priest} />
        <InputUser name="intencion" onChange={setIntention} value={intention} />
        <InputUser name="Imagen" onChange={setImage} value={image} />

        <View style={styles.containerbtn}>
          <Pressable style={styles.btnOpenModal} onPress={editingId ? editMass : createMass}>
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
    margin: 10, 
    padding: 10, 
    backgroundColor: '#E50914', 
    borderRadius: 10, width: 130 
},
  btnText: { 
    color: '#FFFFFF', 
    fontWeight: 'bold', 
    textAlign: 'center' 
},
  Modaltitle: { 
    padding: 15, 
    textAlign: 'center', 
    backgroundColor: '#E50914', 
    color: '#FFFFFF', 
    fontSize: 20 
},
  containerbtn: { 
    flexDirection: 'row', 
    justifyContent: 'space-around'
 },
});