import React, { useState } from 'react';
import ItemCard from './ItemCard';
import { useI18n } from '../context/I18nContext';

export default function TodoItem({ item, onToggle, onDelete }) {
  const { t } = useI18n();
  const [busy, setBusy] = useState(false);

  const prefix = (
    <input
      type="checkbox"
      checked={!!item.done}
      onChange={async () => {
        try {
          setBusy(true);
          await onToggle(item.id, !item.done);
        } finally {
          setBusy(false);
        }
      }}
      disabled={busy}
    />
  );

  const actions = (
    <>
      <button className="btn danger" onClick={() => onDelete(item.id)} disabled={busy}>{t('common.delete')}</button>
    </>
  );

  return (
    <ItemCard
      prefix={prefix}
      title={item.title}
      createdAt={item.createdAt}
      doneAt={item.doneAt}
      actions={actions}
    />
  );
}
