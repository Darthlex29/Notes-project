import {
  createNoteService,
  getAllNotesService,
  getNoteByIdService,
  updateNoteService,
  deleteNoteService,
  getFilteredNotesService,
} from "../services/note.service.js";

// Create a new note
export async function createNote(req, res) {
  try {
    const userId = req.user.id; // La idea es obtener el userId del token JWT
    
    const notesData = Array.isArray(req.body) ? req.body : [req.body];
    const createdNotes = [];

    console.log("Creating notes:", notesData);
    if (!userId) {
      console.error("User ID not found in request");
    }else {
      console.log("User ID found:", userId);
    }

    for (const noteData of notesData) {
      const { title, content, isArchived, categories } = noteData;

      if (!title || !content) {
        return res.status(400).json({ error: "Title and content are required" });
      }
      const note = await createNoteService({
        title,
        content,
        isArchived: isArchived || false,
        userId,
        categories: categories || [],
      });
    }

    res.status(201).json(Array.isArray(req.body) ? createdNotes : createdNotes[0]);
  } catch (err) {
    console.error("Error creating note:", err);
    res.status(400).json({ error: err.message });
  }
}

// Get all notes
export async function getNotes(req, res) {
  try {
    const notes = await getAllNotesService();
    res.json(notes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get note by ID
export async function getNoteById(req, res) {
  try {
    const note = await getNoteByIdService(req.params.id);
    res.json(note);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
}

// Update a note
export async function updateNote(req, res) {
  try {
    const note = await updateNoteService(req.params.id, req.body);
    res.json(note);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Delete a note
export async function deleteNote(req, res) {
  try {
    await deleteNoteService(req.params.id);
    res.json({ message: "Note deleted" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get filtered notes
export async function getFilteredNotes(req, res) {
  try {
    const userId = req.user.id;
    const { categories, title, isArchived } = req.query;
    const categoryIds = categories ? categories.split(",") : [];
    console.log("Parsed category names:", categoryIds);

    const notes = await getFilteredNotesService({
      userId,
      categoryIds,
      title,
      isArchived: isArchived !== undefined ? isArchived === "true" : null,
    });
    res.json(notes);
  } catch (error) {
    console.error("Error getting filtered notes:", error);
    res.status(500).json({ error: error.message });
  }
}
