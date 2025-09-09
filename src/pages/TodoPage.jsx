import React, { useEffect, useMemo, useState } from 'react';
import AddItemForm from '../components/AddItemForm';
import TodoItem from '../components/TodoItem';
import { createTodo, deleteTodo, listTodos, setTodoDone } from '../services/todoService';

export default function TodoPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('all'); // all | done | open

  const params = useMemo(() => ({
    done: filter === 'all' ? undefined : filter === 'done',
    page: 0,
    size: 100,
  }), [filter]);

  async function load() {
    setLoading(true);
    try {
      const data = await listTodos(params);
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      alert('Failed to load todos');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, [filter]);

  async function add(title) {
    await createTodo(title);
    await load();
  }

  async function toggle(id, done) {
    await setTodoDone(id, done);
    await load();
  }

  async function remove(id) {
    if (!window.confirm('Delete this todo?')) return;
    await deleteTodo(id);
    await load();
  }

  return (
    <div className="panel">
      <h2>Todos</h2>
      <AddItemForm onAdd={add} placeholder="New todo title" buttonText="Add Todo" disabled={loading} />
      <div className="filters">
        <span className="hint">Filter:</span>
        <button className={`btn ${filter==='all'?'secondary':''}`} onClick={() => setFilter('all')}>All</button>
        <button className={`btn ${filter==='open'?'secondary':''}`} onClick={() => setFilter('open')}>Open</button>
        <button className={`btn ${filter==='done'?'secondary':''}`} onClick={() => setFilter('done')}>Done</button>
      </div>
      <div className="list">
        {loading && <div className="hint">Loading...</div>}
        {!loading && items.length === 0 && <div className="hint">No items</div>}
        {items.map((it) => (
          <TodoItem key={it.id} item={it} onToggle={toggle} onDelete={remove} />
        ))}
      </div>
    </div>
  );
}

