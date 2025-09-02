import { Note } from "../models/note.model.js";
import { Category } from "../models/category.model.js";
import { Op } from "sequelize";
import { sequelize } from "../database/database.js";

// Service to create a new note
// It checks if the userId is valid and creates a new note with optional categories
export async function createNoteService({
  title,
  content,
  isArchived = false,
  userId,
  categories = [],
}) {
  // 1. Create the note with the provided title, content, isArchived status, and userId
  // It checks if the userId is valid and creates a new note
  const note = await Note.create({
    title,
    content,
    isArchived,
    userId,
  });

  // 2. If categories are provided, associate them with the note
  // It checks if categories exist and associates them with the note
  if (categories.length > 0) {
    const foundCategories = await Category.findAll({
      where: {
        name: categories,
      },
    });

    await note.addCategories(foundCategories);
  }

  return note;
}

// Service to get all notes
// It retrieves all notes from the database and returns them as an array
export async function getAllNotesService() {
  return await Note.findAll({
    include: [
      {
        model: Category,
        through: { attributes: [] }, // Hide data from the join table
      },
    ],
  });
}

// Service to get a note by ID
// It checks if the note exists and returns it
export async function getNoteByIdService(id) {
  const note = await Note.findByPk(id, {
    include: [
      {
        model: Category,
        through: { attributes: [] }, // Hide data from the join table
      },
    ],
  });
  if (!note) throw new Error("Note not found");
  return note;
}

// update a note
// It checks if the note exists and updates its title, content, and isArchived status
export async function updateNoteService(
  id,
  { title, content, isArchived, categories = [] }
) {
  if (!title || !content) {
    throw new Error("Title and content are required");
  }
  let t = await sequelize.transaction();
  try {
    const note = await Note.findByPk(id, { transaction: t });
    if (!note) {
      throw new Error("Note not found");
    }
    await note.update({ title, content, isArchived }, { transaction: t });
    if (categories.length > 0) {
      const foundCategories = await Category.findAll({
        where: {
          name: { [Op.in]: categories },
        },
        transaction: t,
      });
      await note.setCategories(foundCategories, { transaction: t });
    }
    await t.commit();
    const updatedNote = await Note.findByPk(id, {
      include: [{ model: Category, through: { attributes: [] } }],
    });
    return formatNote(updatedNote);
  } catch (error) {
    await t.rollback();
    // Log the error and throw a new error with the message
    console.error("Error updating note:", error);
    throw new Error(error.message);
  }
}

// Delete a note by ID
// It checks if the note exists before attempting to delete
export async function deleteNoteService(id) {
  const note = await Note.findByPk(id);
  if (!note) throw new Error("Note not found");

  await note.destroy();
  return;
}

// Service to get filtered notes
// It allows filtering by userId, category names, title, and isArchived status
// It returns notes that match the specified criteria
// It uses Sequelize's Op to handle optional filters
export async function getFilteredNotesService({
  userId,
  categoryIds,
  title,
  isArchived,
}) {
  const where = { userId };
  if (title) {
    where.title = { [Op.iLike]: `%${title}%` }; // Búsqueda flexible (insensible a mayúsculas)
  }
  if (isArchived !== null) {
    where.isArchived = isArchived;
  }

  let finalNotes = [];

  if (categoryIds && categoryIds.length > 0) {
    // first, we need to find notes that match the categories
    const noteIdsResult = await Note.findAll({
      attributes: ["id"],
      where, // Apply the initial filters
      include: [
        {
          model: Category,
          where: { id: { [Op.in]: categoryIds } },
          attributes: [],
          through: { attributes: [] },
        },
      ],
      raw: true, //return a simple data
    });

    const noteIds = noteIdsResult.map((note) => note.id);

    // if no notes match the categories, return an empty array
    if (noteIds.length === 0) {
      return [];
    }

    // Find all notes that match the found IDs
    // This is the final query to get the notes with the specified IDs and include categories
    finalNotes = await Note.findAll({
      where: {
        id: { [Op.in]: noteIds },
      },
      include: [
        {
          model: Category,
          through: { attributes: [] }, // Hide data from the join table
        },
      ],
      order: [["updatedAt", "DESC"]], // Order by updatedAt in descending order
    });
  } else {
    // if no categories are specified, just get all notes with the other filters
    // This is the final query to get all notes with the specified filters
    finalNotes = await Note.findAll({
      where,
      include: [
        {
          model: Category,
          through: { attributes: [] },
        },
      ],
      order: [["updatedAt", "DESC"]],
    });
  }

  // Format the notes to include only necessary fields
  const formattedNotes = finalNotes.map(formatNote);

  return formattedNotes;
}

function formatNote(note) {
  if (!note) return null;
  return {
    id: note.id,
    title: note.title,
    content: note.content,
    isArchived: note.isArchived,
    categories: note.categories?.map((cat) => ({ name: cat.name })) || [],
  };
}
