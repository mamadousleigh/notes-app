import React, { useState } from "react";
// import {}

const Notesform = ({ addNotes }) => {
  const [content, setContent] = useState(" ");
  const [title, setTitle] = useState("");

  const handleTitle = (e) => {
    setTitle(e.target.value);
  };
  const handleContent = (e) => {
    setContent(e.target.value);
  };
  const onSubmit = (e) => {
    e.preventDefault();
    if ((title && content).trim() === "") return;

    addNotes(title, content);
    setContent("");
    setTitle("");
  };
  return (
    <div className="bg-gray-50 p-3 rounded-2xl shadow border border-gray-400">
      <form onSubmit={onSubmit}>
        <h3 className="font-semibold">create a new notes</h3>
        <div className="flex flex-col">
          <input
            onChange={handleTitle}
            value={title}
            className="bg-white p-2 rounded-lg shadow outline-0 border my-2 border-gray-400"
            type="text"
            placeholder="Note title"
          />

          <textarea
            placeholder="write your notes"
            onChange={handleContent}
            value={content}
            className="bg-white p-2 rounded-lg shadow outline-0 border my-2 border-gray-400"
            rows={5}
          ></textarea>
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-blue-500 p-2 cursor-pointer text-white text-lg capitalize rounded-xl"
          >
            add notes
          </button>
        </div>
      </form>
    </div>
  );
};

export default Notesform;
