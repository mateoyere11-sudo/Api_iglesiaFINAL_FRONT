import AsyncStorage from "@react-native-async-storage/async-storage"
import { Pressable, Text, View } from "react-native"
import { useAuth } from '../../../contexts/AuthProvider'

export default function Home() {
    const { setisSession } = useAuth()

    const logout = async () => {
        await AsyncStorage.removeItem('@session')
        setisSession(null)
    }

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Text>Inicio</Text>
            <Pressable onPress={logout}>
                <Text>Cerrar sesión</Text>
            </Pressable>
        </View>
    )
}