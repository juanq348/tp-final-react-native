import { Stack } from "expo-router";
import { StatusBar } from "react-native-web";
import { NotesProvider } from "../context/NotesContext";

export default function RootLayout(){
    return(
        <NotesProvider>
            <StatusBar style="auto" />
            <Stack
                screenOptions={{
                    headerStyle: { backgroundColor: "#111827" },
                    headerTintColor: "#ffffff",
                    contentStyle: { backgroundColor: "#f3f4f6" },
                }}
            />
        </NotesProvider>
    )
}