import AddNote from "./components/AddNote.jsx";
import NotesList from "./components/NotesList.jsx";
function App() {
  return (
    <div className="container">
      <h1>Notes Dashboard</h1>

      <AddNote />
      <NotesList />
    </div>
  );
}
export default App;
