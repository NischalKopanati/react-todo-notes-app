const TodoFilter = ({ filter, setFilter }) => {
  const filters = ["all", "completed", "pending"];

  return (
    <div className="filter">
      {filters.map((item) => (
        <button
          key={item}
          className={filter === item ? "filter-btn active" : "filter-btn"}
          onClick={() => setFilter(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
};

export default TodoFilter;
