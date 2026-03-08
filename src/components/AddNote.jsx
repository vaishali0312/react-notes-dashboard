import { useContext, useState, useRef, useEffect } from "react";
import { NotesContext } from "../context/NotesContext";

const AddNote = () => {
  const { addNote } = useContext(NotesContext);
  const [note, setNote] = useState("");
  const inputRef = useRef();

  // Focus input automatically
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleAdd = () => {
    if (note.trim() === "") return;

    addNote(note);
    setNote("");
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="text"
        value={note}
        placeholder="Enter note"
        onChange={(e) => setNote(e.target.value)}
      />

      <button onClick={handleAdd}>Add Note</button>
    </div>
  );
};

export default AddNote;