import { useEffect, useState } from 'react';
import { FlatList, Pressable, Text, StyleSheet, View, Modal } from 'react-native';
import axios from 'axios';
import CardEvent from '../components/CardEvent';
import { InputUser } from '../../users/components/inputUser';
import { useAuth } from '../../../contexts/AuthProvider';

export const EventosList = () => {
  const urlApi = process.env.EXPO_PUBLIC_URL_API;
  const endpoint = urlApi + '/events';
  const [dataList, setDataList] = useState([]);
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
      const response = await axios.get(endpoint, config);
      setDataList(response.data.data);
    } catch (error) {
      console.error(error.response?.status, error.response?.data);
    }
  };

  useEffect(() => {
    getEvents();
  }, []);

  const openEditModal = (item) => {
    setEditingId(item.id);
    setTitle(String(item.title ?? ""));
    setDescription(String(item.description ?? ""));
    setEventDate(String(item.event_date ?? ""));
    setType(String(item.type ?? ""));
    setLocation(String(item.location ?? ""));
    setImage(String(item.image ?? ""));
    setVisibleModal(true);
  };

  const closeModal = () => {
    setEditingId(null);
    setTitle("");
    setDescription("");
    setEventDate("");
    setType("");
    setLocation("");
    setImage("");
    setVisibleModal(false);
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
      const response = await axios.delete(endpoint + '/' + id, config);
      if (response.data.success) getEvents();
    } catch (error) {
      console.error(error.response?.status, error.response?.data);
    }
  };

  const createEvent = async () => {
    try {
      const response = await axios.post(endpoint, getBody(), config);
      if (response.data.success) {
        closeModal();
        getEvents();
      }
    } catch (error) {
      console.error(error.response?.status, error.response?.data);
    }
  };

  const editEvent = async () => {
    try {
      const response = await axios.put(endpoint + '/' + editingId, getBody(), config);
      if (response.data.success) {
        closeModal();
        getEvents();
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

      <Pressable style={styles.btnOpenModal} onPress={() => { closeModal(); setVisibleModal(true); }}>
        <Text style={styles.btnText}>Agregar Evento</Text>
      </Pressable>

      <Modal visible={visibleModal} animationType='slide'>
        <Text style={styles.Modaltitle}>{editingId ? "Actualizar evento" : "Agregar evento"}</Text>

        <InputUser name="titulo" onChange={setTitle} value={title} />
        <InputUser name="descripcion" onChange={setDescription} value={description} />
        <InputUser name="fecha (2026-12-24T18:00:00-05:00)" onChange={setEventDate} value={eventDate} />
        <InputUser name="tipo (ej: misa)" onChange={setType} value={type} />
        <InputUser name="lugar" onChange={setLocation} value={location} />
        <InputUser name="URL de la imagen" onChange={setImage} value={image} />

        <View style={styles.containerbtn}>
          <Pressable style={styles.btnOpenModal} onPress={editingId ? editEvent : createEvent}>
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
  btnOpenModal: { margin: 10, padding: 10, backgroundColor: '#E50914', borderRadius: 10, width: 130 },
  btnText: { color: '#FFFFFF', fontWeight: 'bold', textAlign: 'center' },
  Modaltitle: { padding: 15, textAlign: 'center', backgroundColor: '#E50914', color: '#FFFFFF', fontSize: 20 },
  containerbtn: { flexDirection: 'row', justifyContent: 'space-around' },
});