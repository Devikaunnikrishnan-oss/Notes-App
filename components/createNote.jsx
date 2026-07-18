import React, { useState } from "react";

const CreateNote = ({ onAddNote }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [color, setColor] = useState("yellow");

  const colors = ["yellow", "green", "blue"];

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!trimmedContent) {
      alert("Please enter some content for your note.");
      return;
    }

    if (trimmedTitle.length > 100) {
      alert("Title must be under 100 characters.");
      return;
    }

    onAddNote({
      title: trimmedTitle,
      content: trimmedContent,
      color,
    });

    setTitle("");
    setContent("");
    setColor("yellow");
  };

  return (
    <form onSubmit={handleSubmit} className="note-form">
      <input
        type="text"
        placeholder="Title (optional)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Take a note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={3}
      />

      <div className="form-footer">
        <div className="color-selector">
          {colors.map((item) => (
            <button
              key={item}
              type="button"
              className={`color-dot ${item} ${
                color === item ? "active" : ""
              }`}
              onClick={() => setColor(item)}
            />
          ))}
        </div>

        <button type="submit" className="submit-btn">
          Add Note
        </button>
      </div>
    </form>
  );
};

export default CreateNote;