import { useState, useEffect } from "react";
import "./App.css";

const App = () => {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [color, setColor] = useState("yellow");

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    if (!content.trim()) {
      alert("Content cannot be empty!");
      return;
    }
    if (title.length > 100) {
      alert("Title must be under 100 characters!");
      return;
    }
    if (notes.some(n => n.title === title && n.content === content)) {
      alert("Duplicate note!");
      return;
    }

    const newNote = {
      id: Date.now().toString(),
      title,
      content,
      color,
      pinned: false,
      archived: false,
      createdAt: new Date().toISOString(),
    };

    setNotes([newNote, ...notes]);
    setTitle("");
    setContent("");
  };

  const deleteNote = (id) => {
    if (window.confirm("Delete this note?")) {
      setNotes(notes.filter(n => n.id !== id));
    }
  };

  const toggleArchive = (id) => {
    setNotes(notes.map(n =>
      n.id === id ? { ...n, archived: !n.archived } : n
    ));
  };

  const togglePin = (id) => {
    setNotes(notes.map(n =>
      n.id === id ? { ...n, pinned: !n.pinned } : n
    ));
  };

  const renderNotes = (filterFn, sectionTitle) => (
    <>
      <h2 className="section-title">{sectionTitle}</h2>
      <div className="grid">
        {notes.filter(filterFn).map(note => (
          <div key={note.id} className={`note ${note.color}`}>
            <div className="note-header">
              <h2>{note.title}</h2>
              <div className="actions">
                {!note.archived && (
                  <button onClick={() => togglePin(note.id)}>
                    {note.pinned ? "📌" : "📍"}
                  </button>
                )}
                <button onClick={() => toggleArchive(note.id)}>
                  {note.archived ? "↩️" : "📥"}
                </button>
                <button onClick={() => deleteNote(note.id)}>🗑️</button>
              </div>
            </div>
            <p>{note.content}</p>
            <small>{new Date(note.createdAt).toLocaleString()}</small>
          </div>
        ))}
      </div>
    </>
  );

  return (
    <div className="app">
      <h1 className="heading">🗒️ Notes App</h1>

      {/* Create Form */}
      <div className="form">
        <input
          type="text"
          placeholder="Title (optional)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Content (required)"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <div className="color-picker">
          <button onClick={() => setColor("yellow")} className="yellow"></button>
          <button onClick={() => setColor("green")} className="green"></button>
          <button onClick={() => setColor("blue")} className="blue"></button>
          <button onClick={() => setColor("red")} className="red"></button>
          <button onClick={() => setColor("purple")} className="purple"></button>
          <button onClick={() => setColor("gray")} className="gray"></button>
        </div>
        <button onClick={addNote} className="add-btn">Add Note</button>
      </div>

      {renderNotes(n => n.pinned && !n.archived, "📌 Pinned")}
      {renderNotes(n => !n.pinned && !n.archived, "📝 Notes")}
      {renderNotes(n => n.archived, "📦 Archived")}
    </div>
  );
};

export default App;