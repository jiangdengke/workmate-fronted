import React, { useEffect, useMemo, useState } from 'react';
import AddItemForm from '../components/AddItemForm';
import TodoItem from '../components/TodoItem';
import { createTodo, deleteTodo, listTodos, setTodoDone } from '../services/todoService';
import { toast } from 'react-hot-toast';
import { useI18n } from '../context/I18nContext';

export default function TodoPage() {
  const { t } = useI18n();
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
      toast.error('Failed to load todos');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, [filter]);

  async function add(title) {
    try {
      await createTodo(title);
      toast.success(t('todos.added'));
      await load();
    } catch (err) {
      console.error(err);
      toast.error('Failed to add todo');
    }
  }

  async function toggle(id, done) {
    try {
      await setTodoDone(id, done);
      toast.success(done ? t('todos.completed') : t('todos.reopened'));
      await load();
    } catch (err) {
      console.error(err);
      toast.error('Failed to update todo');
    }
  }

  async function remove(id) {
    if (!window.confirm(t('todos.deleteConfirm'))) return;
    try {
      await deleteTodo(id);
      toast.success(t('todos.deleted'));
      await load();
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete todo');
    }
  }

  return (
    <div className="panel">
      <h2>{t('todos.title')}</h2>
      <AddItemForm onAdd={add} placeholder={t('todos.addPlaceholder')} buttonText={t('todos.addButton')} disabled={loading} />
      <div className="filters">
        <span className="hint">{t('common.filter')}</span>
        <button className={`btn ${filter==='all'?'secondary':''}`} onClick={() => setFilter('all')}>{t('common.all')}</button>
        <button className={`btn ${filter==='open'?'secondary':''}`} onClick={() => setFilter('open')}>{t('common.open')}</button>
        <button className={`btn ${filter==='done'?'secondary':''}`} onClick={() => setFilter('done')}>{t('common.done')}</button>
      </div>
      <div className="list">
        {loading && <div className="hint">{t('common.loading')}</div>}
        {!loading && items.length === 0 && <div className="hint">{t('common.noItems')}</div>}
        {items.map((it) => (
          <TodoItem key={it.id} item={it} onToggle={toggle} onDelete={remove} />
        ))}
      </div>
    </div>
  );
}
