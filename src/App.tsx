import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { Card, Mode } from './types';
import { COPY } from './config/copy';
import { LOVE } from './config/love';
import { dkey, specialNote } from './lib/date';
import { flash, rain } from './lib/effects';
import { useAuth } from './hooks/useAuth';
import { useTasks } from './hooks/useTasks';
import { useToast } from './hooks/useToast';
import { IconDefs } from './components/Icons';
import { Cover } from './components/Cover';
import { TaskRow } from './components/TaskRow';
import { AllDoneDialog, CollectionDialog, CounterDialog, HistoryDialog, LetterDialog, LoginDialog, NewCardDialog, ResetDialog, WaitDialog } from './components/Dialogs';
import { EVERY } from './config/cards';

type Dialog =
  | { kind: 'allDone' | 'counter' | 'letter' | 'deck' | 'history' | 'reset' }
  | { kind: 'wait'; id: string }
  | { kind: 'card'; card: Card; allDone: boolean }
  | null;

export default function App() {
  const auth = useAuth();
  const tasks = useTasks(auth.user?.id ?? null);
  const { msg, show, toast } = useToast();
  const [dialog, setDialog] = useState<Dialog>(null);
  const [text, setText] = useState('');
  const input = useRef<HTMLInputElement>(null);

  const { mode, items } = tasks.data;
  const c = COPY[mode];
  const today = dkey(Date.now());
  const todo = items.filter(t => t.k === 'todo')
    .sort((a, b) => Number(!!b.star) - Number(!!a.star) || Number(!!a.wait) - Number(!!b.wait) || a.at - b.at);
  const done = items.filter(t => t.k === 'done' && t.doneAt && dkey(t.doneAt) === today)
    .sort((a, b) => (b.doneAt ?? 0) - (a.doneAt ?? 0));
  const note = specialNote();

  // Đổi giao diện theo phiên bản
  useEffect(() => {
    document.body.className = mode;
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', mode === 'cool' ? '#0b0b0b' : mode === 'whimsy' ? '#e6dcf8' : '#d3e5ff');
  }, [mode]);

  // Phím N để gõ việc mới
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'n' && !dialog && document.activeElement?.tagName !== 'INPUT') { e.preventDefault(); input.current?.focus(); }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [dialog]);

  const open = (d: Dialog) => {
    if (d && d.kind !== 'wait' && d.kind !== 'deck' && d.kind !== 'history' && d.kind !== 'reset') rain(mode, d.kind === 'allDone' || d.kind === 'card' ? 44 : d.kind === 'letter' ? 28 : 22);
    setDialog(d);
  };

  function setMode(m: Mode) {
    if (m === mode) return;
    flash(m);
    tasks.setMode(m);
    toast(COPY[m].modeT);
  }

  function add(e: FormEvent) {
    e.preventDefault();
    const v = text.trim();
    if (!v) return;
    setText('');
    if (v.toLowerCase() === LOVE.keyword.toLowerCase()) { open({ kind: 'letter' }); return; }
    tasks.add(v);
    toast(c.toastAdd);
  }

  function markDone(id: string, love?: boolean, existing?: Card | null) {
    const card = existing !== undefined ? existing : tasks.done(id);
    const allDone = todo.filter(t => t.id !== id).length === 0;
    if (card) setTimeout(() => open({ kind: 'card', card, allDone }), 250);      // chạm mốc: nhận thẻ
    else if (allDone) setTimeout(() => open({ kind: 'allDone' }), 250);
    else if (love) toast(LOVE.loveDone[mode]);
  }
  // Việc con vừa đủ hết thì việc lớn tự xong: xử lý như tick tay (thẻ, lời động viên)
  function subResult(id: string, r: { completed: boolean; card: Card | null }, love?: boolean) {
    if (!r.completed) return;
    toast('Đủ các bước rồi, xong việc!');
    markDone(id, love, r.card);
  }
  const left = EVERY - (tasks.data.doneCount % EVERY);

  const waitTask = dialog?.kind === 'wait' ? items.find(t => t.id === dialog.id) : undefined;
  const close = () => setDialog(null);
  const needLogin = auth.enabled && auth.ready && !auth.user;

  return (
    <>
      <IconDefs />
      <div className="shell">
        <aside className="coverCol">
          <Cover mode={mode} todo={todo.length} done={done.length} onSecret={() => open({ kind: 'counter' })} />
          <div className="vers" role="group" aria-label="Chọn phiên bản">
            <button aria-pressed={mode === 'cute'} onClick={() => setMode('cute')}>Ver. Cute</button>
            <button aria-pressed={mode === 'cool'} onClick={() => setMode('cool')}>Ver. Cool</button>
            <button aria-pressed={mode === 'whimsy'} onClick={() => setMode('whimsy')}>Whimsical</button>
          </div>
          <div className="prog" aria-label={c.prog(left)}>
            <div className="bar"><i style={{ width: `${((EVERY - left) / EVERY) * 100}%` }} /></div>
            <span>{c.prog(left)}</span>
          </div>
          <div className="meta">
            <span>{(mode === 'cool' ? 'LL-' : 'No.') + today.split('-').map(s => s.padStart(2, '0')).join('')}</span>
            <span>{new Date().toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'numeric' })}</span>
          </div>
        </aside>

        <main>
          <div className="list">
            <form className="add" onSubmit={add}>
              <span className="plus" aria-hidden="true" />
              <input ref={input} value={text} onChange={e => setText(e.target.value)} placeholder={c.ph} autoComplete="off" aria-label="Thêm việc" />
              <button type="submit">{c.add}</button>
            </form>
            {note && <p className="note0">{note}</p>}

            <div className="lbl"><h2>{c.todo}</h2><span>{c.n(todo.length)}</span></div>
            {todo.length ? todo.map((t, i) => (
              <TaskRow key={t.id} task={t} n={i + 1} mode={mode}
                onDone={() => markDone(t.id, t.love)} onUndo={() => tasks.undo(t.id)}
                onStar={() => tasks.toggleStar(t.id)} onWait={() => open({ kind: 'wait', id: t.id })}
                onRemove={() => { tasks.remove(t.id); toast('Đã xoá.'); }}
                onRename={text => tasks.rename(t.id, text)} onRenameSub={(sid, text) => tasks.renameSub(t.id, sid, text)}
                onAddSub={text => tasks.addSub(t.id, text)}
                onToggleSub={sid => subResult(t.id, tasks.toggleSub(t.id, sid), t.love)}
                onRemoveSub={sid => subResult(t.id, tasks.removeSub(t.id, sid), t.love)} />
            )) : <div className="empty">{c.empty}</div>}

            {done.length > 0 && (
              <>
                <div className="lbl"><h2>{c.done}</h2><span>{c.n(done.length)}</span></div>
                {done.map(t => (
                  <TaskRow key={t.id} task={t} n={0} mode={mode} onDone={() => {}} onUndo={() => tasks.undo(t.id)}
                    onStar={() => {}} onWait={() => {}} onRemove={() => {}}
                    onRename={() => {}} onRenameSub={() => {}} onAddSub={() => {}} onToggleSub={() => {}} onRemoveSub={() => {}} />
                ))}
              </>
            )}
          </div>

          <footer className="foot">
            <span>{c.sig}</span>
            <span style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              <span>{tasks.status}</span>
              <button className="lnk" onClick={() => open({ kind: 'history' })}>Lịch sử</button>
              <button className="lnk" onClick={() => open({ kind: 'deck' })}>{c.deck} ({tasks.data.cards.length})</button>
              <button className="lnk" onClick={() => open({ kind: 'reset' })}>Xoá dữ liệu</button>
              {auth.user && <button className="lnk" onClick={auth.signOut}>Đăng xuất</button>}
            </span>
          </footer>
        </main>
      </div>

      {needLogin && <LoginDialog mode={mode} onSignIn={auth.signIn} />}
      {!needLogin && dialog?.kind === 'allDone' && <AllDoneDialog mode={mode} onClose={close} />}
      {!needLogin && dialog?.kind === 'counter' && <CounterDialog mode={mode} onClose={close} />}
      {!needLogin && dialog?.kind === 'letter' && <LetterDialog mode={mode} onClose={close} />}
      {!needLogin && dialog?.kind === 'card' && <NewCardDialog mode={mode} onClose={close} card={dialog.card} allDone={dialog.allDone} />}
      {!needLogin && waitTask && <WaitDialog mode={mode} onClose={close} task={waitTask} onSave={v => tasks.setWait(waitTask.id, v)} />}
      {!needLogin && dialog?.kind === 'reset' && <ResetDialog mode={mode} onClose={close} onConfirm={() => { tasks.reset(); toast('Đã xoá sạch'); }} />}
      {!needLogin && dialog?.kind === 'history' && <HistoryDialog mode={mode} onClose={close} items={items} />}
      {!needLogin && dialog?.kind === 'deck' && <CollectionDialog mode={mode} onClose={close} cards={tasks.data.cards} doneCount={tasks.data.doneCount} />}

      <div className={`toast ${show ? 'show' : ''}`} role="status">{msg}</div>
    </>
  );
}