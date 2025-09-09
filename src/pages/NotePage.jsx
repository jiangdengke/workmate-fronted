import React, { useEffect, useState } from 'react';
import ItemCard from '../components/ItemCard';
import { createNote, deleteNote, listNotes } from '../services/noteService';
import { toast } from 'react-hot-toast';
import { useI18n } from '../context/I18nContext';
import MarkdownWysiwyg from '../components/MarkdownWysiwyg';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';

export default function NotePage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [current, setCurrent] = useState('');
  const [drawer, setDrawer] = useState(false);
  const [editor, setEditor] = useState(null);
  const { t } = useI18n();

  async function load() {
    setLoading(true);
    try {
      const data = await listNotes({ page: 0, size: 100 });
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load notes');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function add(text) {
    try {
      await createNote(text);
      toast.success('Note added');
      await load();
    } catch (err) {
      console.error(err);
      toast.error('Failed to add note');
    }
  }

  async function remove(id) {
    if (!window.confirm('Delete this note?')) return;
    try {
      await deleteNote(id);
      toast.success('Note deleted');
      await load();
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete note');
    }
  }

  function exportCurrent() {
    const md = current || '';
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const ts = new Date().toISOString().replace(/[:.]/g,'-');
    a.href = url; a.download = `note-${ts}.md`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  async function saveCurrent() {
    if (!current.trim()) return;
    await add(current.trim());
    if (editor) editor.setMarkdown('');
    setCurrent('');
  }

  function loadIntoEditor(text) {
    if (editor) editor.setMarkdown(text || '');
    setCurrent(text || '');
    setDrawer(false);
  }

  async function removeAndRefresh(id) {
    await remove(id);
    await load();
  }

  return (
    <div className="panel notes-page">
      <div className="md-toolbar">
        <div className="spacer" />
        <button className="btn sm secondary" onClick={() => setDrawer(true)}>{t('common.all') || 'All'}</button>
        <button className="btn sm secondary" onClick={exportCurrent}>{t('notes.export')}</button>
        <button className="btn sm" onClick={saveCurrent} disabled={!current.trim() || loading}>{t('notes.addButton')}</button>
      </div>
      <div className="notes-split">
        <div className="notes-pane">
          <MarkdownWysiwyg onChange={setCurrent} onReady={setEditor} disabled={loading} height="calc(100vh - 220px)" />
        </div>
        <div className="notes-pane">
          <div className="notes-preview-title hint">{t('notes.preview')}</div>
          <div className="md-preview" style={{ minHeight: 'calc(100vh - 250px)' }}>
            <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>
              {current || ''}
            </ReactMarkdown>
          </div>
        </div>
      </div>
      {drawer && (
        <div className="drawer" role="dialog" aria-label="history">
          <div className="drawer-overlay" onClick={() => setDrawer(false)} />
          <div className="drawer-panel">
            <div className="drawer-head">
              <div className="title">{t('notes.title')} {t('common.all') || 'All'}</div>
              <button className="btn sm" onClick={() => setDrawer(false)}>✕</button>
            </div>
            <div className="drawer-body">
              {loading && <div className="hint">{t('common.loading')}</div>}
              {!loading && items.length === 0 && <div className="hint">{t('common.noItems')}</div>}
              {items.map((it) => (
                <div key={it.id} className="item" style={{ gridTemplateColumns: '1fr auto auto' }}>
                  <div className="item-title" style={{ overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{(it.text || '').split('\n')[0] || '(empty)'}</div>
                  <button className="btn sm secondary" onClick={() => loadIntoEditor(it.text)}>Load</button>
                  <button className="btn sm danger" onClick={() => removeAndRefresh(it.id)}>{t('common.delete')}</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
