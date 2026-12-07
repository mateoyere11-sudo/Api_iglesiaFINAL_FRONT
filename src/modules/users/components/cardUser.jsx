import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../../../theme"; // NUEVO

export default function CardUser({ id, name, email, phone, role, FunctionDelete, FunctionEdit }) {
    return (
        <View style={styles.container}>
            <View style={styles.cardP}>
                <View style={styles.info}>
                    <Text style={styles.nameuser}>{name}</Text>
                    <Text style={styles.textuser}>{email}</Text>
                    <Text style={styles.textuser}>{phone}</Text>
                    <Text style={styles.textuser}>{role}</Text>
                </View>

                <Pressable style={styles.editbtn} onPress={FunctionEdit}>
                    <Text style={styles.deletebtnText}>Editar</Text>
                </Pressable>

                <Pressable style={styles.deletebtn} onPress={() => FunctionDelete(id)}>
                    <Text style={styles.deletebtnText}>Eliminar</Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginHorizontal: 20, // NUEVO: antes 12
        marginVertical: 8,
    },
    cardP: {
        backgroundColor: colors.white,
        padding: 14,
        borderRadius: 16,
        minHeight: 120, // NUEVO: antes height fija de 110
        flexDirection: 'row',
        borderWidth: 1,
        borderColor: colors.accent,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 6,
        elevation: 2,
    },
    nameuser: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.primary,
    },
    textuser: {
        marginTop: 2,
        color: colors.textSoft,
        fontSize: 14,
    },
    deletebtn: {
        backgroundColor: colors.textSoft,
        height: 34,
        paddingHorizontal: 14,
        justifyContent: 'center',
        borderRadius: 999,
        position: 'absolute',
        right: 14,
        bottom: 14,
    },
    editbtn: {
        backgroundColor: colors.primary,
        height: 34,
        paddingHorizontal: 14,
        justifyContent: 'center',
        borderRadius: 999,
        position: 'absolute',
        right: 104, // NUEVO: antes 90, para que no se pegue con Eliminar
        bottom: 14,
    },
    deletebtnText: {
        color: colors.white,
        fontSize: 13,
        fontWeight: '600',
    },
    info: {
        margin: 10,
    },
});