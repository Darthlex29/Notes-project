// Import all models to ensure they are registered
import { User } from "../models/user.model.js";
import { Note } from "../models/note.model.js";
import { Category } from "../models/category.model.js";

export function setupAssociations() {
  console.log("Setting up database associations...");

  // User <-> Note:  A user can have many notes, and a note belongs to one user, one to many relationship
  User.hasMany(Note, { foreignKey: "userId", onDelete: "CASCADE" });
  Note.belongsTo(User, { foreignKey: "userId" });

   // Note <-> Category: A note can belong to many categories, and a category can have many notes, many to many relationship
  Note.belongsToMany(Category, {
    through: "NoteCategory",
    foreignKey: "noteId",
    timestamps: false,
  });
  Category.belongsToMany(Note, {
    through: "NoteCategory",
    foreignKey: "categoryId",
    timestamps: false,
  });

  console.log("Associations setup complete.");
}
