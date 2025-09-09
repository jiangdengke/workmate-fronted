import React, { useEffect, useState } from 'react';
import AddItemForm from '../components/AddItemForm';
import ItemCard from '../components/ItemCard';
import { createNote, deleteNote, listNotes } from '../services/noteService';

export default function NotePage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const data = await listNotes({ page: 0, size: 100 });
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      alert('Failed to load notes');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function add(text) {
    await createNote(text);
    await load();
  }

  async function remove(id) {
    if (!window.confirm('Delete this note?')) return;
    await deleteNote(id);
    await load();
  }

  return (
    <div className="panel">
      <h2>Notes</h2>
      <AddItemForm onAdd={add} placeholder="Note text" buttonText="Add Note" disabled={loading} multiline />
      <div className="list">
        {loading && <div className="hint">Loading...</div>}
        {!loading && items.length === 0 && <div className="hint">No items</div>}
        {items.map((it) => (
          <ItemCard
            key={it.id}
            text={it.text}
            createdAt={it.createdAt}
            actions={<button className="btn danger" onClick={() => remove(it.id)}>Delete</button>}
          />
        ))}
      </div>
    </div>
  );
}
