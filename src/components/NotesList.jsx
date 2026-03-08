import { useContext, useMemo } from "react";
import { NotesContext } from "../context/NotesContext";

function NotesList() {
  const { notes, selectedNote, setSelectedNote } = useContext(NotesContext);

  const totalNotes = useMemo(() => {
    return notes.length;
  }, [notes]);

  return (
    <div>
      <h3>Total Notes: {totalNotes}</h3>

      <ul>
        {notes.map((note) => (
          <li
            key={note.id}
            onClick={() => setSelectedNote(note.id)}
            className={selectedNote === note.id ? "selected" : ""}
          >
            {note.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NotesList;
