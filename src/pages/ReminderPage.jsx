import React, { useEffect, useState } from 'react';
import ItemCard from '../components/ItemCard';
import { createReminder, deleteReminder, listReminders } from '../services/reminderService';
import { toast } from 'react-hot-toast';
import { useI18n } from '../context/I18nContext';
import DateTimePicker from '../components/DateTimePicker';

export default function ReminderPage() {
  const { t } = useI18n();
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
      toast.error('Failed to load reminders');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, [status]);

  async function add(e) {
    e.preventDefault();
    if (!text.trim() || !atTime) return;
    const iso = new Date(atTime).toISOString();
    try {
      await createReminder(text.trim(), iso);
      setText('');
      setAtTime('');
      toast.success(t('reminders.added'));
      await load();
    } catch (err) {
      console.error(err);
      toast.error('Failed to add reminder');
    }
  }

  async function remove(id) {
    if (!window.confirm('Delete this reminder?')) return;
    try {
      await deleteReminder(id);
      toast.success(t('reminders.deleted'));
      await load();
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete reminder');
    }
  }

  return (
    <div className="panel">
      <h2>{t('reminders.title')}</h2>
      <form className="form" onSubmit={add}>
        <textarea
          name="reminder-text"
          id="reminder-text"
          value={text}
          placeholder={t('reminders.textPlaceholder')}
          onChange={(e) => setText(e.target.value)}
          rows={2}
          style={{ flex: 1, background: '#0b1220', border: '1px solid #1f2937', color: 'var(--text)', borderRadius: 8, padding: '10px 12px' }}
        />
        <DateTimePicker value={atTime} onChange={setAtTime} />
        <button className="btn sm" type="submit" disabled={!text.trim() || !atTime || loading}>{loading ? '...' : t('reminders.add')}</button>
      </form>
      <div className="filters">
        <span className="hint">{t('common.status')}</span>
        <button className={`btn ${status==='all'?'secondary':''}`} onClick={() => setStatus('all')}>{t('common.all')}</button>
        <button className={`btn ${status==='upcoming'?'secondary':''}`} onClick={() => setStatus('upcoming')}>{t('reminders.upcoming')}</button>
        <button className={`btn ${status==='due'?'secondary':''}`} onClick={() => setStatus('due')}>{t('reminders.due')}</button>
        <button className={`btn ${status==='sent'?'secondary':''}`} onClick={() => setStatus('sent')}>{t('reminders.sent')}</button>
      </div>
      <div className="list">
        {loading && <div className="hint">{t('common.loading')}</div>}
        {!loading && items.length === 0 && <div className="hint">{t('common.noItems')}</div>}
        {items.map((it) => (
          <ItemCard
            key={it.id}
            text={it.text}
            createdAt={it.createdAt}
            atTime={it.atTime}
            sent={it.sent}
            actions={<button className="btn danger" onClick={() => remove(it.id)}>{t('common.delete')}</button>}
          />
        ))}
      </div>
    </div>
  );
}
