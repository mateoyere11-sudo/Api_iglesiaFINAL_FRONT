import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../../../theme"; // NUEVO

export default function CardMass({ id, title, mass_date, location, priest, intention, image, FunctionDelete, FunctionEdit }) {
    return (
        <View style={styles.container}>
            <View style={styles.cardP}>
                <Image source={{ uri: image }}  style={styles.image} />
                <View style={styles.info}>

                    <Text style={styles.title}>{title}</Text>

                    <View style={{ flexDirection:"row", gap:10 }}  >
                        <Text style={styles.label}  >Fecha:</Text>{/* NUEVO: style={styles.label} */}
                    <Text style={styles.text}>{new Date(mass_date).toLocaleString('es-CO')}</Text>

                    </View>
                    <View style={{ flexDirection:"row", gap:10 }}  >
                        <Text style={styles.label}  >Ubicacion:</Text>{/* NUEVO */}
                        <Text style={styles.text}>{location}</Text>
                    </View>
                    <View style={{ flexDirection:"row", gap:10 }}  >
                        <Text style={styles.label}  >Encargado:</Text>{/* NUEVO */}
                        <Text style={styles.text}>{priest}</Text>
                    </View>
                    <View style={{ flexDirection:"row", gap:10 }}  >
                        <Text style={styles.label}  >Intencion:</Text>{/* NUEVO */}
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
        marginHorizontal: 20,
        marginVertical: 8
    },
    cardP: {
        backgroundColor: colors.white,
        padding: 14,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.accent
    },
    info: {
        margin: 10,
        gap: 8
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.primary
    },
    label: { // NUEVO
        fontWeight: '700',
        fontSize: 14,
        color: colors.primary
    },
    text: {
        flex: 1, // NUEVO: para que el texto largo baje de línea y no se salga
        color: colors.textSoft,
        fontSize: 14,
        lineHeight: 20
    },
    buttons: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 10
    },
    editbtn: {
        backgroundColor: colors.primary,
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 999
    },
    deletebtn: {
        backgroundColor: colors.textSoft,
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 999
    },
    btnText: {
        color: colors.white,
        fontWeight: '600'
    },
    image: {
        height: 180,
        width: '100%',
        borderRadius: 12,
        backgroundColor: colors.background // NUEVO: color de relleno si la imagen no carga
    }
});