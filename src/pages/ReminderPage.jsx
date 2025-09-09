import React, { useEffect, useState } from 'react';
import ItemCard from '../components/ItemCard';
import { createReminder, deleteReminder, listReminders } from '../services/reminderService';

export default function ReminderPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('all'); // all|upcoming|due|sent
  const [text, setText] = useState('');
  const [atTime, setAtTime] = useState(''); // datetime-local value

  async function load() {
    setLoading(true);
    try {
      const data = await listReminders({ status, page: 0, size: 100 });
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      alert('Failed to load reminders');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, [status]);

  async function add(e) {
    e.preventDefault();
    if (!text.trim() || !atTime) return;
    const iso = new Date(atTime).toISOString();
    await createReminder(text.trim(), iso);
    setText('');
    setAtTime('');
    await load();
  }

  async function remove(id) {
    if (!window.confirm('Delete this reminder?')) return;
    await deleteReminder(id);
    await load();
  }

  return (
    <div className="panel">
      <h2>Reminders</h2>
      <form className="form" onSubmit={add}>
        <textarea
          name="reminder-text"
          id="reminder-text"
          value={text}
          placeholder="Reminder text"
          onChange={(e) => setText(e.target.value)}
          rows={2}
          style={{ flex: 1, background: '#0b1220', border: '1px solid #1f2937', color: 'var(--text)', borderRadius: 8, padding: '10px 12px' }}
        />
        <input
          type="datetime-local"
          name="reminder-at"
          id="reminder-at"
          autoComplete="off"
          value={atTime}
          onChange={(e) => setAtTime(e.target.value)}
        />
        <button className="btn" type="submit" disabled={!text.trim() || !atTime || loading}>{loading ? '...' : 'Add Reminder'}</button>
      </form>
      <div className="filters">
        <span className="hint">Status:</span>
        <button className={`btn ${status==='all'?'secondary':''}`} onClick={() => setStatus('all')}>All</button>
        <button className={`btn ${status==='upcoming'?'secondary':''}`} onClick={() => setStatus('upcoming')}>Upcoming</button>
        <button className={`btn ${status==='due'?'secondary':''}`} onClick={() => setStatus('due')}>Due</button>
        <button className={`btn ${status==='sent'?'secondary':''}`} onClick={() => setStatus('sent')}>Sent</button>
      </div>
      <div className="list">
        {loading && <div className="hint">Loading...</div>}
        {!loading && items.length === 0 && <div className="hint">No items</div>}
        {items.map((it) => (
          <ItemCard
            key={it.id}
            text={it.text}
            createdAt={it.createdAt}
            atTime={it.atTime}
            sent={it.sent}
            actions={<button className="btn danger" onClick={() => remove(it.id)}>Delete</button>}
          />
        ))}
      </div>
    </div>
  );
}
