import { Text, StyleSheet, View } from "react-native";
import { colors } from "../theme";

export default function TituloSeccion ({children}){
    return <Text  style={styles.Titulo}>{children}</Text>
}

const styles = StyleSheet.create({
    Titulo:{
        fontSize:24,
        fontWeight:'700',
        color:colors.prymari,
        marginBottom:12,
    }
})