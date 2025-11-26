import { CameraView, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
    Alert,
    Button,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useNotes } from "../context/NotesContext";

export default function CreateNoteScreen() {
    const router = useRouter();
    const { addNote } = useNotes();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [imageUri, setImageUri] = useState(null);
    const [showCamera, setShowCamera] = useState(false);

    const [permission, requestPermission] = useCameraPermissions();
    const cameraRef = useRef(null);

    const askForPermissionAndOpen = async () => {
        if (!permission || !permission.granted) {
            const perm = await requestPermission();
            if (!perm.granted) {
                Alert.alert(
                "Permiso requerido",
                "Necesitamos acceso a la cámara para tomar la foto."
                );
                return;
            }
        }
        setShowCamera(true);
    };

    const handleTakePicture = async () => {
        try {
            if (cameraRef.current) {
                const photo = await cameraRef.current.takePictureAsync();
                setImageUri(photo.uri);
                setShowCamera(false);
            }
        } catch (error) {
            console.error("Error al tomar foto", error);
            Alert.alert("Error", "No se pudo tomar la foto.");
        }
    };

    const handleSave = async () => {
        if (!title.trim()) {
            Alert.alert("Validación", "El título es obligatorio.");
            return;
        }
        if (!imageUri) {
            Alert.alert("Validación", "Debes tomar una foto para la nota.");
            return;
        }

        try {
            await addNote({
                title: title.trim(),
                description: description.trim(),
                imageUri,
            });
            router.replace("/"); 
        } catch (error) {
            console.error("Error al crear nota", error);
            Alert.alert("Error", "No se pudo guardar la nota.");
        }
    };

    if (!permission) {
        return (
            <View style={styles.center}>
                <Text>Cargando permisos de cámara...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
        {showCamera ? (
            <View style={styles.cameraContainer}>
            <CameraView
                ref={cameraRef}
                style={styles.camera}
                facing="back"
            />
            <View style={styles.cameraButtons}>
                <Button title="Tomar foto" onPress={handleTakePicture} />
                <Button
                    title="Cancelar"
                    color="#ef4444"
                    onPress={() => setShowCamera(false)}
                />
            </View>
            </View>
        ) : (
            <ScrollView contentContainerStyle={styles.form}>
            <Text style={styles.label}>Título</Text>
            <TextInput
                style={styles.input}
                value={title}
                onChangeText={setTitle}
                placeholder="Título de la nota"
            />

            <Text style={styles.label}>Descripción</Text>
            <TextInput
                style={[styles.input, styles.textArea]}
                value={description}
                onChangeText={setDescription}
                placeholder="Descripción..."
                multiline
            />

            <Text style={styles.label}>Imagen</Text>

            {imageUri ? (
                <Image source={{ uri: imageUri }} style={styles.preview} />
            ) : (
                <View style={styles.previewPlaceholder}>
                    <Text style={styles.previewPlaceholderText}>
                        Todavía no hay imagen
                    </Text>
                </View>
            )}

            <TouchableOpacity
                style={styles.cameraButton}
                onPress={askForPermissionAndOpen}
            >
                <Text style={styles.cameraButtonText}>Abrir cámara</Text>
            </TouchableOpacity>

            <View style={styles.saveButtons}>
                <Button title="Guardar nota" onPress={handleSave} />
            </View>
            </ScrollView>
        )}
        </View>
    );
    }

    const styles = StyleSheet.create({
        container: { flex: 1 },
        center: {
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
        },
        form: {
            padding: 16,
            gap: 12,
        },
        label: {
            fontWeight: "bold",
            color: "#111827",
        },
        input: {
            borderWidth: 1,
            borderColor: "#d1d5db",
            borderRadius: 8,
            paddingHorizontal: 10,
            paddingVertical: 8,
            backgroundColor: "#ffffff",
        },
        textArea: {
            minHeight: 80,
            textAlignVertical: "top",
        },
        preview: {
            width: "100%",
            height: 220,
            borderRadius: 8,
            marginBottom: 8,
        },
        previewPlaceholder: {
            width: "100%",
            height: 220,
            borderRadius: 8,
            backgroundColor: "#e5e7eb",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 8,
        },
        previewPlaceholderText: {
            color: "#6b7280",
        },
        cameraButton: {
            backgroundColor: "#111827",
            paddingVertical: 12,
            borderRadius: 8,
            alignItems: "center",
            marginBottom: 16,
        },
        cameraButtonText: {
            color: "#ffffff",
            fontWeight: "bold",
        },
        saveButtons: {
            marginTop: 8,
        },
        cameraContainer: {
            flex: 1,
            backgroundColor: "#000",
        },
        camera: {
            flex: 1,
        },
        cameraButtons: {
            padding: 16,
            flexDirection: "row",
            justifyContent: "space-between",
            gap: 12,
        },
});