import { useLocalSearchParams, useRouter } from "expo-router";
import {
    ActivityIndicator,
    Alert,
    Button,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { useNotes } from "../../context/NotesContext";

export default function NoteDetailScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams();
    const noteId = Array.isArray(id) ? id[0] : id;

    const { getNoteById, deleteNote, isLoading } = useNotes();

    if (isLoading) {
        return (
        <View style={styles.center}>
            <ActivityIndicator size="large" />
            <Text>Cargando nota...</Text>
        </View>
        );
    }

    const note = getNoteById(noteId);

    if (!note) {
        return (
        <View style={styles.center}>
            <Text>Nota no encontrada.</Text>
            <Button title="Volver" onPress={() => router.replace("/")} />
        </View>
        );
    }

    const handleDelete = () => {
        Alert.alert(
        "Eliminar nota",
        "¿Seguro que deseas eliminar esta nota?",
        [
            { text: "Cancelar", style: "cancel" },
            {
            text: "Eliminar",
            style: "destructive",
            onPress: async () => {
                await deleteNote(noteId);
                router.replace("/");
            },
            },
        ]
        );
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
        {note.imageUri && (
            <Image source={{ uri: note.imageUri }} style={styles.image} />
        )}

        <Text style={styles.title}>{note.title}</Text>

        <Text style={styles.date}>
            Creada: {new Date(note.createdAt).toLocaleString()}
        </Text>
        <Text style={styles.date}>
            Última modificación: {new Date(note.updatedAt).toLocaleString()}
        </Text>

        {note.description ? (
            <Text style={styles.description}>{note.description}</Text>
        ) : (
            <Text style={styles.descriptionEmpty}>
            Sin descripción agregada.
            </Text>
        )}

        <View style={styles.buttonsRow}>
            <Button
                title="Editar"
                onPress={() => router.push(`/edit/${note.id}`)}
            />
            <Button
                title="Eliminar"
                color="#ef4444"
                onPress={handleDelete}
            />
        </View>
        </ScrollView>
    );
    }

    const styles = StyleSheet.create({
        container: {
            padding: 16,
            gap: 12,
        },
        center: {
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
        },
        image: {
            width: "100%",
            height: 260,
            borderRadius: 8,
        },
        title: {
            fontSize: 22,
            fontWeight: "bold",
            color: "#111827",
        },
        date: {
            fontSize: 12,
            color: "#6b7280",
        },
        description: {
            fontSize: 16,
            color: "#111827",
            marginTop: 8,
        },
        descriptionEmpty: {
            fontSize: 14,
            color: "#6b7280",
            marginTop: 8,
        },
        buttonsRow: {
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 16,
            gap: 12,
        },
});
