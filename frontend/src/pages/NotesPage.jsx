import React, { useEffect, useState } from "react";
import { useNotes } from "../hooks/NoteHooks";
import NoteCard from "../components/NoteCard";
import { Link } from "react-router-dom";
import { getCategoriesRequest } from "../api/categories";

function NotesPage() {
  const { getNotes, notes } = useNotes();

  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [showArchived, setShowArchived] = useState("active");

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadCategories = async () => {
    try {
      const categoriesResponse = await getCategoriesRequest();
      const uniqueCategories = Array.from(
        new Map(categoriesResponse.data.map((cat) => [cat.id, cat])).values()
      );
      setCategories(uniqueCategories);
    } catch (error) {
      console.error("Error al cargar las categorías", error);
    }
  };

  useEffect(() => {
    async function loadInitialData() {
      setLoading(true);
      await Promise.all([getNotes(), loadCategories()]);
      setLoading(false);
    }
    loadInitialData();
  }, []);

  const handleSearch = () => {
    const filters = {};
    if (searchTerm.trim() !== "") filters.title = searchTerm.trim();
    if (filterCategory !== "all") filters.categories = filterCategory;
    if (showArchived === "active") filters.isArchived = "false";
    else if (showArchived === "archived") filters.isArchived = "true";
    getNotes(filters);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-800 text-white">
        Cargando...
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gray-800 p-4 md:p-8">
      <div className="bg-zinc-900 p-4 rounded-lg mb-6 flex flex-col gap-4 sticky top-4 z-10">
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search by title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:flex-1 bg-zinc-700 text-white px-4 py-2 rounded-md"
          />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="w-full md:w-48 bg-zinc-700 text-white px-4 py-2 rounded-md"
          >
            <option value="all">All categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          <select
            value={showArchived}
            onChange={(e) => setShowArchived(e.target.value)}
            className="w-full md:w-40 bg-zinc-700 text-white px-4 py-2 rounded-md"
          >
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="archived">Archived</option>
          </select>
          <button
            onClick={handleSearch}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 font-semibold"
          >
            Search
          </button>
        </div>
      </div>

      {notes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {notes.map((note) => (
            <NoteCard note={note} key={note.id} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-white">
          <h2 className="text-2xl font-bold">No notes found 🤔</h2>
          <p className="text-zinc-400 mt-2">
            Try changing the filters or create your first note.
          </p>
          <Link
            to="/notes/new"
            className="mt-4 inline-block bg-blue-500 text-white font-semibold px-4 py-2 rounded-lg"
          >
            Create a note
          </Link>
        </div>
      )}
    </div>
  );
}

export default NotesPage;
