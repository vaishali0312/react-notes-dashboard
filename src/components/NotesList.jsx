import { useContext, useState } from "react";
import { NotesContext } from "../context/NotesContext";

const NotesList = () => {
  const { notes } = useContext(NotesContext);
  const [selectedIndex, setSelectedIndex] = useState(null);

  return (
    <ul>
      {notes.map((note, index) => (
        <li
          key={index}
          onClick={() => setSelectedIndex(index)}
          style={{
            cursor: "pointer",
            background: selectedIndex === index ? "yellow" : "white",
            margin: "5px",
            padding: "5px",
          }}
        >
          {note}
        </li>
      ))}
    </ul>
  );
};

export default NotesList;