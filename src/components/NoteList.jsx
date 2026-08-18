import React from "react";
import NoteCard from "./NoteCard";

const NoteList = ({ notes, deleteNotes }) => {
  return (
    <div className="mt-3">
      <h3 className="text-2xl font-bold capitalize">my notes</h3>
      <div>
        {notes.length === 0 ? (
          <p>no content avialable</p>
        ) : (
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 ">
            {notes.map((note) => (
              <NoteCard key={note.id} note={note} deleteNotes={deleteNotes} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NoteList;
