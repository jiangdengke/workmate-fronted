import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useI18n } from '../context/I18nContext';

function pad(n){ return String(n).padStart(2,'0'); }
function toLocalString(d){
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function parseLocal(str){
  if(!str) return null;
  const m = str.match(/^(\d{4})-(\d{2})-(\d{2})[T\s](\d{2}):(\d{2})/);
  if(!m) return null;
  const [ , y, M, d, h, m2 ] = m;
  return new Date(Number(y), Number(M)-1, Number(d), Number(h), Number(m2));
}

export default function DateTimePicker({ value, onChange, disabled }) {
  const { locale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const now = useMemo(() => new Date(), []);
  const selected = useMemo(() => parseLocal(value) || null, [value]);

  const [view, setView] = useState(() => selected || new Date());
  const [hour, setHour] = useState(() => (selected ? selected.getHours() : now.getHours()));
  const [minute, setMinute] = useState(() => (selected ? selected.getMinutes() : Math.floor(now.getMinutes()/5)*5));

  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  useEffect(() => {
    if (selected) {
      setView(selected);
      setHour(selected.getHours());
      setMinute(selected.getMinutes());
    }
  }, [selected]);

  const monthName = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(view);
  const weekdayFmt = new Intl.DateTimeFormat(locale, { weekday: 'short' });
  const weekdayHeaders = Array.from({length:7}).map((_,i)=>{
    const d = new Date(2021, 7, 1 + i); // arbitrary week starting Sunday
    return weekdayFmt.format(d);
  });

  const first = new Date(view.getFullYear(), view.getMonth(), 1);
  const startIdx = first.getDay(); // 0=Sun
  const daysInMonth = new Date(view.getFullYear(), view.getMonth()+1, 0).getDate();
  const cells = [];
  for(let i=0;i<startIdx;i++) cells.push(null);
  for(let d=1; d<=daysInMonth; d++) cells.push(d);

  function prevMonth(){ setView(new Date(view.getFullYear(), view.getMonth()-1, 1)); }
  function nextMonth(){ setView(new Date(view.getFullYear(), view.getMonth()+1, 1)); }
  function setToday(){ const d = new Date(); setView(d); setHour(d.getHours()); setMinute(Math.floor(d.getMinutes()/5)*5); }
  function clear(){ onChange && onChange(''); setOpen(false); }
  function confirm(dateNum){
    const d = dateNum ? new Date(view.getFullYear(), view.getMonth(), dateNum, hour, minute) : (selected || new Date(view.getFullYear(), view.getMonth(), 1, hour, minute));
    onChange && onChange(toLocalString(d));
    setOpen(false);
  }

  return (
    <div className="dtp" ref={rootRef}>
      <input
        type="text"
        className="dtp-input"
        value={selected ? `${selected.getFullYear()}-${pad(selected.getMonth()+1)}-${pad(selected.getDate())} ${pad(selected.getHours())}:${pad(selected.getMinutes())}` : ''}
        onClick={() => !disabled && setOpen(true)}
        readOnly
        placeholder="YYYY-MM-DD HH:mm"
        disabled={disabled}
      />
      <button className="btn" type="button" onClick={() => setOpen((o)=>!o)} disabled={disabled}>📅</button>
      {open && (
        <div className="dtp-pop">
          <div className="dtp-head">
            <button className="dtp-nav" onClick={prevMonth}>&lt;</button>
            <div className="dtp-title">{monthName}</div>
            <button className="dtp-nav" onClick={nextMonth}>&gt;</button>
          </div>
          <div className="dtp-grid dtp-week">
            {weekdayHeaders.map((w, i) => (
              <div key={i} className="dtp-cell wk">{w}</div>
            ))}
          </div>
          <div className="dtp-grid">
            {cells.map((d, i) => {
              const isSel = d && selected && selected.getFullYear()===view.getFullYear() && selected.getMonth()===view.getMonth() && selected.getDate()===d;
              const isToday = d && now.getFullYear()===view.getFullYear() && now.getMonth()===view.getMonth() && now.getDate()===d;
              return (
                <button key={i} type="button" className={`dtp-cell day ${isSel?'sel':''} ${isToday?'today':''}`} onClick={() => confirm(d)} disabled={!d}>{d||''}</button>
              );
            })}
          </div>
          <div className="dtp-time">
            <select value={hour} onChange={(e)=>setHour(Number(e.target.value))}>
              {Array.from({length:24}).map((_,h)=> <option key={h} value={h}>{pad(h)}</option>)}
            </select>
            <span>:</span>
            <select value={minute} onChange={(e)=>setMinute(Number(e.target.value))}>
              {Array.from({length:12}).map((_,i)=> i*5).map(m => <option key={m} value={m}>{pad(m)}</option>)}
            </select>
          </div>
          <div className="dtp-actions">
            <button type="button" className="btn" onClick={setToday}>{t('date.today', { default: 'Today' })}</button>
            <div className="spacer" />
            <button type="button" className="btn" onClick={clear}>{t('date.clear', { default: 'Clear' })}</button>
            <button type="button" className="btn secondary" onClick={()=>confirm()}>{t('date.set', { default: 'Set' })}</button>
          </div>
        </div>
      )}
    </div>
  );
}

