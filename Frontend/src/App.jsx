import { useEffect, useState } from 'react'
import axios from 'axios';

const noteColors = ['#FFF176', 'rgb(255, 183, 77)', '#EF9A9A', '#CE93D8', '#81C784', '#4DD0E1', '#F06292', '#A1887F'];

const App = () => {
  const [text, setText] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [notes, setNotes] = useState([]);
  const [filteredNotes, setFilteredNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [update, setUpdate] = useState(false);
  const [updateNote, setUpdateNote] = useState(null);

  async function createNote() {
    setLoading(true);
    await axios.post(import.meta.env.VITE_BASE_URI, {
      title, desc: description
    });
    setLoading(false);
    fetchNotes();
  }

  const fetchNotes = async () => {
    setLoading(true);
    const response = await axios.get(import.meta.env.VITE_BASE_URI);
    setNotes(response.data.notes);
    setLoading(false);
  }

  const updateNoteHandler = async () => {
    setLoading(true);
    await axios.put(`${import.meta.env.VITE_BASE_URI}${updateNote._id}`, updateNote);
    setLoading(false);
    setUpdate(false);
    fetchNotes();
  }

  useEffect(() => {
    fetchNotes();
  }, []);

  useEffect(() => {
    setFilteredNotes(notes);
  }, [notes]);

  useEffect(() => {
    setFilteredNotes(() => {
      if (text == "") {
        return notes;
      }
      return notes.filter(note => {
        return note.title.includes(text);
      });
    });
  }, [text, notes]);

  return (
    <div className='app-wrapper'>
      <div className="blob-1 bg-blob"></div>
      <div className="blob-2 bg-blob"></div>
      <div className="blob-3 bg-blob"></div>

      <header className="header">
        <div className="header-inner">
          <div className="logo-group">
            <span className="logo-icon">📝</span><h1 className="logo-text">MyNotes</h1>
          </div>
          <input className="search-input" placeholder="🔍  Search notes…" type="text" value={text} onChange={(e) => { setText(e.target.value); }} />
        </div>
      </header>

      <section className="create-section">
        <form className="create-form" onSubmit={(e) => {
          e.preventDefault();
          if (title.length === 0) return;
          createNote();
          setTitle("");
          setDescription("");
        }}>
          <div className="create-inputs">
            <input className="input create-title" placeholder="Title…" type="text" value={title}
              onChange={(e) => { setTitle(e.target.value) }} required />
            <input className="input create-desc" placeholder="Description (optional)" type="text" value={description}
              onChange={(e) => { setDescription(e.target.value) }} />
          </div>
          <button type="submit" disabled={loading} className="btn btn-create"><span className="btn-icon">+</span> Add Note</button>
        </form>
      </section>

      <main className="notes-grid">
        {filteredNotes.length === 0 ?
          <div className="empty-state">
            <span className="empty-icon">🗂️</span>
            <p>No notes yet — create one above!</p>
          </div> : filteredNotes.map((note, idx) => {
            return <div key={note + idx} className="note-card" style={{ backgroundColor: noteColors[idx % noteColors.length], animationDelay: 0.1 * idx + "s" }}>
              <div className="pin"></div>
              <h2 className="note-title">{note.title}</h2>
              {note.desc && <p className="note-desc">{note.desc}</p>}
              <div className="note-actions">
                <button className="icon-btn icon-btn-edit" title="Edit" onClick={() => {
                  setUpdate(true);
                  setUpdateNote({ ...note, idx });
                }}>✏️</button>
                <button className="icon-btn icon-btn-delete" title="Delete" onClick={async () => {
                  setLoading(true);
                  await axios.delete(import.meta.env.VITE_BASE_URI + note._id);
                  setLoading(false);
                  fetchNotes();
                }}>🗑️</button>
              </div>
            </div>
          })}
      </main>

      {update && <div className="modal-overlay">
        <div className="modal" style={{ borderTop: `5px solid ${noteColors[updateNote.idx % noteColors.length]}` }}>
          <div className="modal-header">
            <h2 className="modal-title">Edit Note</h2>
            <button className="modal-close" onClick={() => { setUpdate(false) }} >✕</button>
          </div>
          <form className="modal-form">
            <label className="label">Title</label>
            <input className="input modal-input" type="text" value={updateNote.title} onChange={(e) => {
              setUpdateNote(prev => {
                return { ...prev, title: e.target.value }
              })
            }} />
            <label className="label">Description</label>
            <input className="input modal-input" type="text" value={updateNote.desc} onChange={(e) => {
              setUpdateNote(prev => {
                return { ...prev, desc: e.target.value }
              })
            }} />
            <div className="modal-actions">
              <button type="button" className="btn btn-cancel" onClick={() => { setUpdate(false) }}>Cancel</button>
              <button type="submit" className="btn btn-save" onClick={updateNoteHandler}>Save Changes</button></div>
          </form>
        </div>
      </div>}
    </div>
  )
}

export default App
