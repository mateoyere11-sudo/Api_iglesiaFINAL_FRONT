import { Ionicons, FontAwesome5, MaterialIcons } from "@expo/vector-icons"
import { Tabs } from "expo-router"

export default function TabsLayout() {
    return (
        <Tabs>
            <Tabs.Screen
                name="index"
                options={{
                    title: "Inicio",
                    tabBarIcon: ({ color, size }) => <Ionicons name="home" color={color} size={size} />
                }}
            />
            <Tabs.Screen
                name="parroquias"
                options={{
                    title: "Misas",
                    tabBarIcon: ({ color, size }) => <FontAwesome5 name="church" size={size} color={color} />
                }}
            />
            <Tabs.Screen
                name="usuarios"
                options={{
                    title: "Usuarios",
                    tabBarIcon: ({ color, size }) => <FontAwesome5 name="users" size={size} color={color} />
                }}
            />
            <Tabs.Screen
                name="eventos"
                options={{
                    title: "Eventos",
                    tabBarIcon: ({ color, size }) => <MaterialIcons name="event" size={size} color={color} />
                }}
            />
        </Tabs>
    )
}