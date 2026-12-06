import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function CardMass({ id, title, mass_date, location, priest, intention, image, FunctionDelete, FunctionEdit }) {
    return (
        <View style={styles.container}>
            <View style={styles.cardP}>
                <Image source={{ uri: image }}  style={styles.image} />
                <View style={styles.info}>

                    <Text style={styles.title}>{title}</Text>

                    <View style={{ flexDirection:"row", gap:10 }}  >
                        <Text style={{ fontWeight:'bold' }}  >Fecha:</Text>
                    <Text style={styles.text}>{new Date(mass_date).toLocaleString('es-CO')}</Text>

                    </View>
                    <View style={{ flexDirection:"row", gap:10 }}  >
                        <Text style={{ fontWeight:'bold' }}  >Ubicacion:</Text>
                        <Text style={styles.text}>{location}</Text>
                    </View>
                    <View style={{ flexDirection:"row", gap:10 }}  >
                        <Text style={{ fontWeight:'bold' }}  >Encargado:</Text>
                        <Text style={styles.text}>{priest}</Text>
                    </View>
                    <View style={{ flexDirection:"row", gap:10 }}  >
                        <Text style={{ fontWeight:'bold' }}  >Intencion:</Text>
                        <Text style={styles.text}>{intention}</Text>
                    </View>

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
    container: {
        marginHorizontal: 12,
        marginVertical: 6
    },
    cardP: {
        backgroundColor: '#fff',
        padding: 10, borderRadius: 10,
        borderWidth: 1,
        borderColor: '#2A2A2A'
    },
    info: {
        margin: 10,
        gap:8
    },
    title: {
        fontSize: 17,
        fontWeight: '700'
    },
    text: {
        marginTop: 2,
        color: '#A0A0A0',
        fontSize: 13 },
    buttons: { 
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 10 },
    editbtn: {
        backgroundColor: '#FFB800', 
        padding: 8, 
        borderRadius: 5
    },
    deletebtn: {
        backgroundColor: '#E50914', 
        padding: 8, 
        borderRadius: 5
    },
    btnText: {
        color: '#FFFFFF'
    },
    image: {
        height: 300,
        width: '100%',
        border:'1px solid black',
        borderRadius:10
    }
});