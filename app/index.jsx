import { useRouter } from "expo-router";
import {
    ActivityIndicator,
    Button,
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useNotes } from "../context/NotesContext";

export default function HomeScreen() {
    const router = useRouter();
    const { notes, isLoading } = useNotes();

    const renderItem = ({ item }) => (
        <TouchableOpacity
        style={styles.item}
        onPress={() => router.push(`/note/${item.id}`)}
        >
        {item.imageUri ? (
            <Image source={{ uri: item.imageUri }} style={styles.thumbnail} />
        ) : (
            <View style={[styles.thumbnail, styles.thumbnailPlaceholder]}>
            <Text style={styles.thumbnailText}>Sin foto</Text>
            </View>
        )}
        <View style={styles.itemTextContainer}>
            <Text style={styles.itemTitle}>{item.title}</Text>
            <Text style={styles.itemDate}>
            Última modif.:{" "}
            {new Date(item.updatedAt).toLocaleString()}
            </Text>
        </View>
        </TouchableOpacity>
    );

    if (isLoading) {
        return (
        <View style={styles.center}>
            <ActivityIndicator size="large" />
            <Text>Cargando notas...</Text>
        </View>
        );
    }

    return (
        <View style={styles.container}>
        <Button
            title="Crear nueva nota"
            onPress={() => router.push("/create")}
        />

        {notes.length === 0 ? (
            <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
                No hay notas todavía. Crea la primera.
            </Text>
            </View>
        ) : (
            <FlatList
            data={notes}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.listContent}
            />
        )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    center: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    listContent: {
        marginTop: 16,
        gap: 8,
    },
    item: {
        flexDirection: "row",
        backgroundColor: "#ffffff",
        borderRadius: 8,
        padding: 8,
        alignItems: "center",
        elevation: 2,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 1 },
        shadowRadius: 2,
    },
    thumbnail: {
        width: 64,
        height: 64,
        borderRadius: 8,
        backgroundColor: "#e5e7eb",
    },
    thumbnailPlaceholder: {
        alignItems: "center",
        justifyContent: "center",
    },
    thumbnailText: {
        fontSize: 10,
        color: "#6b7280",
        textAlign: "center",
    },
    itemTextContainer: {
        marginLeft: 12,
        flex: 1,
    },
    itemTitle: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#111827",
    },
    itemDate: {
        fontSize: 12,
        color: "#6b7280",
        marginTop: 4,
    },
    emptyContainer: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    emptyText: {
        marginTop: 16,
        fontSize: 14,
        color: "#4b5563",
    },
});
