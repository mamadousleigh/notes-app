import React from "react";
import { MdDelete } from "react-icons/md";

const NoteCard = ({ note, deleteNotes }) => {
  return (
    <div className="bg-white p-2 rounded-xl shadow border border-gray-400 mt-2">
      <h3>
        <span className="font-semibold">Tilte:</span>
        {note.title}
      </h3>
      <p>{note.content}</p>
      <button
        className="mt-1 bg-red-500 px-4 py-2 text-white rounded-lg shadow cursor-pointer text-xl"
        onClick={() => deleteNotes(note.id)}
      >
        <MdDelete />
      </button>
    </div>
  );
};

export default NoteCard;
