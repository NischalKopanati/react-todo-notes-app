import { useState, useEffect } from "react";

const NoteForm = ({ onSave, noteToEdit, onCancel }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Personal");

  useEffect(() => {
    if (noteToEdit) {
      setTitle(noteToEdit.title);
      setContent(noteToEdit.content);
      setCategory(noteToEdit.category);
    } else {
      setTitle("");
      setContent("");
      setCategory("Personal");
    }
  }, [noteToEdit]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (title.trim() === "" || content.trim() === "") {
      return;
    }

    onSave({ title, content, category });
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Note title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <textarea
        placeholder="Write your note here"
        rows="4"
        value={content}
        onChange={(event) => setContent(event.target.value)}
      />
      <select
        value={category}
        onChange={(event) => setCategory(event.target.value)}
      >
        <option value="Personal">Personal</option>
        <option value="Work">Work</option>
        <option value="Study">Study</option>
      </select>

      <div className="form-buttons">
        <button type="submit" className="btn primary">
          {noteToEdit ? "Update Note" : "Add Note"}
        </button>
        {noteToEdit && (
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default NoteForm;