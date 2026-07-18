import React from "react";

const NoteItem = ({ note, onTogglePin, onToggleArchive, onDelete }) => {
  const formattedDate = new Date(note.createdAt).toLocaleString(undefined, {
    dateStyle: "short",
    timeStyle: "short",
  });

  return (
    <div className={`note-card ${note.color}`}>
      <div className="note-header">
        <h3>{note.title || "Untitled Note"}</h3>

        <div className="action-buttons">
          {onTogglePin && (
            <button
              onClick={() => onTogglePin(note.id)}
              title={note.isPinned ? "Unpin Note" : "Pin Note"}
            >
              {note.isPinned ? "📌" : "📍"}
            </button>
          )}

          <button
            onClick={() => onToggleArchive(note.id)}
            title={note.isArchived ? "Restore Note" : "Archive Note"}
          >
            {note.isArchived ? "↩️" : "📥"}
          </button>

          <button
            onClick={() => onDelete(note.id)}
            title="Delete Note"
          >
            🗑️
          </button>
        </div>
      </div>

      <p className="note-body">{note.content}</p>

      <small className="note-date">
        {formattedDate}
      </small>
    </div>
  );
};

export default NoteItem;