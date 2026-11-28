const SearchBar = ({ value, onChange }) => {
  return (
    <input
      type="text"
      className="search-bar"
      placeholder="Search notes..."
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
};

export default SearchBar;
