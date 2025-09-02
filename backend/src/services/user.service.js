import { User } from "../models/user.model.js";
import { hashPassword } from "../utils/crypto.js";

// Service to create a new user
// It checks if the user already exists by email and hashes the password before saving
export async function createUserService({ username, email, password }) {
  const existing = await User.findOne({ where: { email } });
  if (existing) throw new Error("User already exists");

  const user = await User.create({
    username,
    email,
    password: password ? await hashPassword(password) : user.password,
  });

  return user;
}

// Service to get all users
// It retrieves all users from the database and returns them as an array
export async function getAllUsersService() {
  return await User.findAll();
}

// Service to get a user by ID
// It checks if the user exists and returns it
export async function getUserByIdService(id) {
  const user = await User.findByPk(id);
  if (!user) throw new Error("User not found");
  return user;
}

// Service to update a user
// It hashes the password if provided and updates the user details
export async function updateUserService(id, { username, email, password }) {
  const user = await User.findByPk(id);
  if (!user) throw new Error("User not found");

  const updatedData = {
    username,
    email,
    password: password ? await hashPassword(password) : user.password,
  };

  await user.update(updatedData);
  return user;
}

// Service to delete a user by ID
// It checks if the user exists before attempting to delete
export async function deleteUserService(id) {
  const user = await User.findByPk(id);
  if (!user) throw new Error("User not found");
  await user.destroy();
  return;
}