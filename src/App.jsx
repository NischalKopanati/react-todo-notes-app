import { useState } from "react";
import Header from "./components/Header.jsx";
import TodoApp from "./components/TodoApp.jsx";
import NotesApp from "./components/NotesApp.jsx";

const App = () => {
  const [page, setPage] = useState("todo");

  return (
    <div className="app">
      <Header page={page} setPage={setPage} />
      <main className="container">
        {page === "todo" ? <TodoApp /> : <NotesApp />}
      </main>
    </div>
  );
};

export default App;