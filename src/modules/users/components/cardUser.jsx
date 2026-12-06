import { Pressable, StyleSheet, Text, View } from "react-native";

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
        marginHorizontal: 12,
        marginVertical: 6,
    },
    cardP: {
        backgroundColor: '#fff',
        padding: 10,
        borderRadius: 10,
        height: 110,
        flexDirection: 'row',
        borderWidth: 1,
        borderColor: '#2A2A2A',
        shadowColor: '#121212',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 6,
        elevation: 2,
    },
    nameuser: {
        fontSize: 17,
        fontWeight: '700',
    },
    textuser: {
        marginTop: 2,
        color: '#A0A0A0',
        fontSize: 13,
    },
    deletebtn: {
        backgroundColor: '#E50914',
        height: 30,
        padding: 10,
        justifyContent: 'center',
        borderRadius: 5,
        position: 'absolute',
        right: 10,
        bottom: 10,
    },
    editbtn: {
        backgroundColor: '#FFB800',
        height: 30,
        padding: 10,
        justifyContent: 'center',
        borderRadius: 5,
        position: 'absolute',
        right: 90,
        bottom: 10,
    },
    deletebtnText: {
        color: '#FFFFFF',
    },
    info: {
        margin: 10,
    },
});