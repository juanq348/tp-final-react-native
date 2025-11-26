import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

const NotesContext = createContext(null);
const STORAGE_KEY = "@photo_notes";

export function NotesProvider({ children }) {
    const [notes, setNotes] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadNotes = async () => {
        try {
            const saved = await AsyncStorage.getItem(STORAGE_KEY);
            if (saved) {
            setNotes(JSON.parse(saved));
            }
        } catch (error) {
            console.error("Error al cargar notas", error);
        } finally {
            setIsLoading(false);
        }
        };

        loadNotes();
    }, []);

    const persistNotes = async (newNotes) => {
        try {
            setNotes(newNotes);
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newNotes));
        } catch (error) {
            console.error("Error al guardar notas", error);
        }
    };

    const addNote = async ({ title, description, imageUri }) => {
            const now = new Date().toISOString();
            const newNote = {
            id: Date.now().toString(),
            title,
            description,
            imageUri,
            createdAt: now,
            updatedAt: now,
        };

        const newNotes = [newNote, ...notes];
        await persistNotes(newNotes);
        return newNote;
    };

    const updateNote = async (id, { title, description, imageUri }) => {
        const now = new Date().toISOString();

        const newNotes = notes.map((note) =>
        note.id === id
            ? {
                ...note,
                title,
                description,
                imageUri: imageUri || note.imageUri,
                updatedAt: now,
            }
            : note
        );

        await persistNotes(newNotes);
    };

    const deleteNote = async (id) => {
        const newNotes = notes.filter((note) => note.id !== id);
        await persistNotes(newNotes);
    };

    const getNoteById = (id) => notes.find((note) => note.id === id);

    return (
        <NotesContext.Provider
        value={{
            notes,
            isLoading,
            addNote,
            updateNote,
            deleteNote,
            getNoteById,
        }}
        >
            {children}
        </NotesContext.Provider>
    );
}

export function useNotes() {
    const ctx = useContext(NotesContext);
    if (!ctx) {
        throw new Error("useNotes debe usarse dentro de NotesProvider");
    }
    return ctx;
}
