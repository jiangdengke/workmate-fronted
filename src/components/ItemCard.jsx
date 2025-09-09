import React from 'react';

export default function ItemCard({ title, text, createdAt, doneAt, atTime, sent, actions, prefix }) {
  const display = title ?? text;
  return (
    <div className="item">
      {prefix || null}
      <div>
        <div className="item-title">{display}</div>
        <div className="item-meta">
          {createdAt ? `Created: ${new Date(createdAt).toLocaleString()}` : ''}
          {doneAt ? ` • Done: ${new Date(doneAt).toLocaleString()}` : ''}
          {atTime ? ` • At: ${new Date(atTime).toLocaleString()}` : ''}
          {typeof sent === 'boolean' ? ` • Sent: ${sent ? 'Yes' : 'No'}` : ''}
        </div>
      </div>
      <div className="item-actions">{actions}</div>
    </div>
  );
}
