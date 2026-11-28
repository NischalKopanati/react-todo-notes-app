import { useState, useEffect } from "react";
import NoteForm from "./NoteForm.jsx";
import SearchBar from "./SearchBar.jsx";
import NoteCard from "./NoteCard.jsx";
import "../css/Notes.css";

const NotesApp = () => {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const saveNote = (data) => {
    const time = new Date().toLocaleString();

    if (editId) {
      setNotes(
        notes.map((note) =>
          note.id === editId ? { ...note, ...data, time } : note
        )
      );
      setEditId(null);
    } else {
      const newNote = { id: Date.now(), ...data, time };
      setNotes([newNote, ...notes]);
    }
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
    if (editId === id) {
      setEditId(null);
    }
  };

  const noteToEdit = notes.find((note) => note.id === editId);

  const visibleNotes = notes.filter((note) => {
    const allText = `${note.title} ${note.content} ${note.category}`;
    return allText.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <section>
      <h2>Notes App</h2>
      <NoteForm
        onSave={saveNote}
        noteToEdit={noteToEdit}
        onCancel={() => setEditId(null)}
      />
      <SearchBar value={search} onChange={setSearch} />

      {visibleNotes.length === 0 ? (
        <p className="empty">No notes found.</p>
      ) : (
        <div className="notes-grid">
          {visibleNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={setEditId}
              onDelete={deleteNote}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default NotesApp;