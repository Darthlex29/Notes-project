import { useState, useEffect } from "react";
import { NoteContext } from "../hooks/NoteHooks";
import {
  createNoteRequest,
  getFilteredNotesRequest,
  deleteNoteRequest,
  updateNoteRequest,
  getNoteRequest,
} from "../api/note";

export function NoteProvider({ children }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const getNotes = async (filters = {}) => {
    try {
      setLoading(true);

      const query = {};

      if (filters.title) query.title = filters.title;
      if (filters.categories) {
        query.categories = Array.isArray(filters.categories)
          ? filters.categories.join(",")
          : filters.categories;
      }
      if (filters.isArchived !== undefined)
        query.isArchived = filters.isArchived;

      const res = await getFilteredNotesRequest(query); // 👈 ENVÍA COMO OBJETO
      setNotes(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error:", error.response?.data || error.message);
      setLoading(false);
    }
  };

  const createNote = async (note) => {
    try {
      console.log("Creating note:", note);
      const res = await createNoteRequest(note);
    } catch (error) {
      console.error("Error creating note:", error);
    }
  };

  const deleteNote = async (id) => {
    try {
      await deleteNoteRequest(id);
      setNotes(notes.filter((note) => note.id !== id));
      alert("Note deleted successfully");
    } catch (error) {
      console.error("Error deleting note:", error);
    }
  };

  const getNote = async (id) => {
    try {
      const res = await getNoteRequest(id);
      return res.data;
    } catch (error) {
      console.error("Error fetching note:", error);
    }
  };

  const updateNote = async (id, note) => {
    try {
      const res = await updateNoteRequest(id, note);
      setNotes(notes.map((n) => (n.id === id ? res.data : n)));
      alert("Note updated successfully");
    } catch (error) {
      console.error("Error updating note:", error);
    }
  };

  const onArchive = async (id, note) => {
    try {
      const updatedNote = {
        ...note,
        isArchived: !note.isArchived,
      };
      await updateNote(id, updatedNote);
      await getNotes();
    } catch (error) {
      console.error("Error archiving note:", error);
    }
  };

  return (
    <NoteContext.Provider
      value={{
        notes,
        setNotes,
        loading,
        setLoading,
        createNote,
        getNotes,
        deleteNote,
        getNote,
        updateNote,
        onArchive,
      }}
    >
      {children}
    </NoteContext.Provider>
  );
}
