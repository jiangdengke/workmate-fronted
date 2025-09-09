import React, { useEffect, useRef, useState } from 'react';
import Editor from '@toast-ui/editor';
import '@toast-ui/editor/dist/toastui-editor.css';
import '@toast-ui/editor/dist/i18n/zh-cn';
import { useI18n } from '../context/I18nContext';
import { toast } from 'react-hot-toast';

export default function MarkdownWysiwyg({ onChange, disabled, height = '70vh', onReady }) {
  const { t, locale } = useI18n();
  const holderRef = useRef(null);
  const editorRef = useRef(null);
  const [canSave, setCanSave] = useState(false);

  useEffect(() => {
    if (!holderRef.current) return;
    const ed = new Editor({
      el: holderRef.current,
      height,
      initialEditType: 'wysiwyg',
      previewStyle: 'tab',
      usageStatistics: false,
      language: locale === 'zh' ? 'zh-CN' : 'en-US',
      hideModeSwitch: true,
      placeholder: t('notes.addPlaceholder'),
      toolbarItems: [],
    });
    editorRef.current = ed;
    onReady && onReady(ed);
    const sub = ed.on('change', () => {
      const md = ed.getMarkdown();
      setCanSave(md.trim().length > 0 && !disabled);
      onChange && onChange(md);
    });
    return () => {
      ed.off('change', sub);
      ed.destroy();
      editorRef.current = null;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [holderRef, locale]);

  return (
    <div className="mdw">
      <div ref={holderRef} />
    </div>
  );
}
