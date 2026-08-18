import React, { useEffect, useState } from "react";
import Notesform from "./components/Notesform";
import NoteList from "./components/NoteList";

const App = () => {
  const [notes, setNotes] = useState(() => {
    const saveNotes = localStorage.getItem("notes");
    return saveNotes ? JSON.parse(saveNotes) : [];
  });

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNotes = (title, content) => {
    const newNotes = {
      id: Math.floor(Date.now().toFixed(2)),
      title,
      content,
    };
    setNotes([...notes, newNotes]);
  };

  const deleteNotes = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };
  return (
    <div className="flex flex-col min-h-screen items-center px-6 py-7 bg-gray-50 w-full">
      <div className="bg-gray-200 p-3 w-full max-w-5xl rounded-2xl shadow border border-gray-500">
        <h1 className="capitalize font-bold text-xl">notes app</h1>
        <Notesform addNotes={addNotes} />
        <NoteList notes={notes} deleteNotes={deleteNotes} />
      </div>
    </div>
  );
};

export default App;
