import { useState, useRef, useEffect, useContext } from "react";
import { NotesContext } from "../context/NotesContext";

function AddNote() {
  const [input, setInput] = useState("");
  const { addNote } = useContext(NotesContext);

  const inputRef = useRef();

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleAdd = () => {
    if (!input) return;
    addNote(input);
    setInput("");
  };

  return (
    <div className="input-section">
      <input
        ref={inputRef}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter note"
      />

      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default AddNote;
