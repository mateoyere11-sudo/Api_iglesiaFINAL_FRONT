import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function CardEvent({ id, title, description, type, event_date, location, image, FunctionDelete, FunctionEdit }) {
    return (
        <View style={styles.container}>
            <View style={styles.cardP}>
                {image && <Image source={{ uri: image }} style={styles.image} />}

                <View style={styles.info}>
                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.text}>{description}</Text>
                    <Text style={styles.text}>Tipo: {type}</Text>
                    <Text style={styles.text}>Fecha: {new Date(event_date).toLocaleString('es-CO')}</Text>
                    <Text style={styles.text}>Ubicacion: {location}</Text>
                </View>

                <View style={styles.buttons}>
                    <Pressable style={styles.editbtn} onPress={FunctionEdit}>
                        <Text style={styles.btnText}>Editar</Text>
                    </Pressable>

                    <Pressable style={styles.deletebtn} onPress={() => FunctionDelete(id)}>
                        <Text style={styles.btnText}>Eliminar</Text>
                    </Pressable>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { marginHorizontal: 12, marginVertical: 6 },
    cardP: { backgroundColor: '#fff', padding: 10, borderRadius: 10, borderWidth: 1, borderColor: '#2A2A2A' },
    info: { margin: 10, gap: 8 },
    title: { fontSize: 17, fontWeight: '700' },
    text: { color: '#A0A0A0', fontSize: 13 },
    buttons: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10 },
    editbtn: { backgroundColor: '#FFB800', padding: 8, borderRadius: 5 },
    deletebtn: { backgroundColor: '#E50914', padding: 8, borderRadius: 5 },
    btnText: { color: '#FFFFFF' },
    image: { height: 300, width: '100%', borderRadius: 10 },
});