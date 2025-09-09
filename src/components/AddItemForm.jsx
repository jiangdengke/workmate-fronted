import React, { useState } from 'react';

export default function AddItemForm({ onAdd, placeholder = 'Enter title...', buttonText = 'Add', disabled, multiline = false, buttonClassName = 'btn' }) {
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const canSubmit = title.trim().length > 0 && !loading && !disabled;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!canSubmit) return;
    try {
      setLoading(true);
      await onAdd(title.trim());
      setTitle('');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      {multiline ? (
        <textarea
          name="title"
          value={title}
          placeholder={placeholder}
          onChange={(e) => setTitle(e.target.value)}
          rows={3}
          style={{ flex: 1, background: '#0b1220', border: '1px solid #1f2937', color: 'var(--text)', borderRadius: 8, padding: '10px 12px' }}
        />
      ) : (
        <input
          type="text"
          name="title"
          value={title}
          placeholder={placeholder}
          onChange={(e) => setTitle(e.target.value)}
        />
      )}
      <button type="submit" disabled={!canSubmit} className={buttonClassName}>
        {loading ? '...' : buttonText}
      </button>
    </form>
  );
}
