import React, { useEffect, useState } from "react";
import { get, useForm } from "react-hook-form";
import { useNotes } from "../hooks/NoteHooks";
import {
  getCategoriesRequest,
  createCategoryRequest,
  deleteCategoryRequest,
} from "../api/categories";
import { useNavigate, useParams } from "react-router-dom";

function NotesFormPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm();
  const { createNote, getNote, updateNote } = useNotes();
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();
  const params = useParams();

  const [newCategoryName, setNewCategoryName] = useState("");

  useEffect(() => {
    async function loadNoteAndCategories() {
      if (params.id) {
        try {
          const [note, categoriesResponse] = await Promise.all([
            getNote(params.id),
            getCategoriesRequest(),
          ]);

          setCategories(categoriesResponse.data);
          const categoryNames = note.categories.map((cat) => cat.name);

          setValue("title", note.title);
          setValue("content", note.content);
          setValue("isArchived", note.isArchived);
          setValue("categories", categoryNames);
        } catch (error) {
          console.error("Error al cargar los datos para editar", error);
        }
      } else {
        const response = await getCategoriesRequest();
        setCategories(response.data);
      }
    }
    loadNoteAndCategories();
  }, [params.id, getNote, setValue]);

  const onSubmit = handleSubmit((data) => {
    if (params.id) {
      updateNote(params.id, data);
    } else {
      createNote(data);
    }
    navigate("/notes");
  });

  const handleNewCategory = async () => {
    if (!newCategoryName.trim()) return;
    try {
      const newCategory = { name: newCategoryName };
      const response = await createCategoryRequest(newCategory);

      setCategories([...categories, response.data]);
      setNewCategoryName("");
    } catch (error) {
      console.error("Error creating category:", error);
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this category? This action cannot be undone."
      )
    ) {
      return;
    }
    try {
      await deleteCategoryRequest(categoryId);
      setCategories(categories.filter((cat) => cat.id !== categoryId));
    } catch (error) {
      console.error("Error deleting category:", error);
      alert("Failed to delete category. It might be in use by other notes.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-800">
      <div className="bg-zinc-900 text-white max-w-md w-full p-10 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-6 text-center">Write your Note</h2>

        <form onSubmit={onSubmit} className="flex flex-col space-y-4">
          <input
            type="text"
            placeholder="Title"
            {...register("title", { required: true })}
            className="w-full bg-zinc-700 text-white px-4 py-2 rounded-md"
          />
          {errors.title && (
            <span className="text-red-500 text-sm">Title is required</span>
          )}

          <textarea
            placeholder="Content"
            {...register("content", { required: true })}
            rows="4"
            className="w-full bg-zinc-700 text-white px-4 py-2 rounded-md"
          ></textarea>
          {errors.content && (
            <span className="text-red-500 text-sm">Content is required</span>
          )}

          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              {...register("isArchived")}
              className="rounded text-blue-500"
            />
            <span>Archived</span>
          </label>

          <div className="mt-4">
            <p className="mb-2">Categories:</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="flex items-center gap-2 bg-zinc-700 text-white text-sm pl-3 pr-2 py-1 rounded-full"
                >
                  <input
                    type="checkbox"
                    value={cat.name}
                    {...register("categories")}
                    className="h-4 w-4 rounded text-blue-500 bg-gray-700 border-gray-600 focus:ring-blue-600"
                  />
                  <label className="cursor-pointer">{cat.name}</label>
                  <button
                    type="button"
                    onClick={() => handleDeleteCategory(cat.id)}
                    className="text-zinc-400 hover:text-white font-bold"
                  >
                    &times;
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2 mt-4">
              <input
                type="text"
                placeholder="New category name..."
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                className="w-full bg-zinc-700 text-white px-4 py-2 rounded-md text-sm"
              />
              <button
                type="button"
                onClick={handleNewCategory}
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 font-semibold"
              >
                Add
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded-md my-4 hover:bg-blue-600"
          >
            Save
          </button>
          <button
            type="button"
            onClick={() => navigate("/notes")}
            className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700"
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

export default NotesFormPage;
