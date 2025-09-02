import { User } from "../models/user.model.js";
import { Category } from "../models/category.model.js";
import { Note } from "../models/note.model.js";
import { hashPassword } from "../utils/crypto.js";

export async function createDefaultData() {
  const defaultEmail = "admin@example.com";
  const defaultPassword = "admin123";

  let user = await User.findOne({ where: { email: defaultEmail } });
  if (!user) {
    const hashedPassword = await hashPassword(defaultPassword);
    user = await User.create({
      username: "admin",
      email: defaultEmail,
      password: hashedPassword,
    });
    console.log(`✅ Usuario por defecto creado: ${defaultEmail}`);
  }

  // Crear categoría por defecto
  let category = await Category.findOne({ where: { name: "Test" } });
  if (!category) {
    category = await Category.create({ name: "Test" });
    console.log("✅ Categoría por defecto creada: General");
  }

  // Crear nota por defecto
  const existingNotes = await user.getNotes?.();
  if (!existingNotes || existingNotes.length === 0) {
    const note = await Note.create({
      title: "Welcome to Fullstack Notes App",
      content: "This is a default note.",
      userId: user.id,
    });
    await note.addCategory(category);
    console.log(
      "✅ Nota por defecto creada y asociada al usuario y categoría."
    );
  }
}
