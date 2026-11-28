const NoteCard = ({ note, onEdit, onDelete }) => {
  const { id, title, content, category, time } = note;

  return (
    <div className="note-card">
      <span className="category">{category}</span>
      <h3>{title}</h3>
      <p>{content}</p>
      <small>{time}</small>
      <div className="note-buttons">
        <button className="btn" onClick={() => onEdit(id)}>
          Edit
        </button>
        <button className="btn danger" onClick={() => onDelete(id)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default NoteCard;