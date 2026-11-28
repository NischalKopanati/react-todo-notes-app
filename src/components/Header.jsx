import logo from "../assets/logo.svg";

const Header = ({ page, setPage }) => {
  return (
    <header className="header">
      <div className="brand">
        <img src={logo} alt="logo" />
        <h1>My Productivity App</h1>
      </div>
      <nav className="nav">
        <button
          className={page === "todo" ? "nav-btn active" : "nav-btn"}
          onClick={() => setPage("todo")}
        >
          To-Do App
        </button>
        <button
          className={page === "notes" ? "nav-btn active" : "nav-btn"}
          onClick={() => setPage("notes")}
        >
          Notes App
        </button>
      </nav>
    </header>
  );
};

export default Header;