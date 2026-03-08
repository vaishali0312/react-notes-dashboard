import AddNote from "./components/AddNote";
import NotesList from "./components/NotesList";
import NotesCount from "./components/NotesCount";
import { NotesProvider } from "./context/NotesContext";

function App() {
  return (
    <NotesProvider>
      <h1>Notes Dashboard</h1>

      <AddNote />
      <NotesCount />
      <NotesList />

    </NotesProvider>
  );
}

export default App;