import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { useAuth } from '../../../contexts/AuthProvider'

export default function LoginUser() {
    const [email, setemail] = useState("")
    const [password, setPassword] = useState("")
    const { setisSession } = useAuth()
    const urlApi = process.env.EXPO_PUBLIC_URL_API;
    
    const accesUser = async () => {
        if (!email || !password) return

        try {
            const response = await axios.post(urlApi + '/auth/login', { email: email.trim(), password });
            console.log("LOGIN:", JSON.stringify(response.data, null, 2))

            const token = response.data.data?.token ?? response.data.token

            if (!token) {
                console.log("No encontré el token en la respuesta")
                return
            }

            await AsyncStorage.setItem('@session', token)
            setisSession(token)
        } catch (error) {
            console.error(error.response?.data ?? error.message);
        }
    }

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: "center" }}>
            <Text>Email</Text>
            <TextInput
                value={email}
                onChangeText={setemail}
                placeholder="Usuario"
                autoCapitalize="none"
            />
            <Text>Contraseña</Text>
            <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Contraseña"
                secureTextEntry
            />
            <Pressable onPress={accesUser}>
                <Text>Acceder</Text>
            </Pressable>
        </View>
    )
}