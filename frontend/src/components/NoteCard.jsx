import React from "react";
import { useNotes } from "../hooks/NoteHooks";
import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function NoteCard({ note }) {
  const { deleteNote, onArchive } = useNotes();
  const navigate = useNavigate();

  return (
    <div className="bg-zinc-800 text-white p-5 rounded-lg shadow-lg flex flex-col justify-between h-full border border-transparent hover:border-blue-500 transition-all duration-300">
      <div>
        <header className="flex justify-between items-start mb-3">
          <h2 className="text-xl font-bold">{note.title}</h2>
          {note.isArchived && (
            <span className="bg-yellow-800 text-yellow-200 text-xs font-semibold px-2.5 py-1 rounded-full">
              Archived
            </span>
          )}
        </header>

        <p className="text-gray-300 text-sm mb-4 line-clamp-4">
          {note.content}
        </p>
      </div>

      <footer>
        <div className="flex flex-wrap gap-2 mb-4">
          {Array.isArray(note.categories) &&
            note.categories.map((category, index) => (
              <span
                key={category.id || index}
                className="bg-zinc-700 text-blue-300 text-xs font-medium px-3 py-1 rounded-full"
              >
                {typeof category === "string" ? category : category.name}
              </span>
            ))}
        </div>
      </footer>
      <div className="flex justify-end gap-2 mt-2">
        <Link
          to={`/notes/${note.id}`}
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-1 rounded-md"
        >
          Update
        </Link>

        <button
          onClick={() => onArchive(note.id, note)}
          className="bg-yellow-600 hover:bg-yellow-700 text-white text-sm px-3 py-1 rounded-md"
        >
          {note.isArchived ? "Active" : "Archive"}
        </button>

        <button
          onClick={() => deleteNote(note.id)}
          className="bg-red-600 hover:bg-red-700 text-white text-sm px-3 py-1 rounded-md"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default NoteCard;
