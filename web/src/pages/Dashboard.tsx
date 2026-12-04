import { useEffect, useState, useCallback } from 'react';
import type { Entity } from '../../shared/types.ts';
import { api } from '../lib/api.ts';
import { useAuth } from '../lib/auth.tsx';
import { useI18n } from '../lib/i18n.tsx';
import { cn } from '../lib/utils.ts';

type Row = Record<string, any>;
const STAGES: [string, string, string][] = [['new', 'New', 'جديد'], ['contacted', 'Contacted', 'تم التواصل'], ['qualified', 'Qualified', 'مؤهل'], ['proposal', 'Proposal', 'عرض سعر'], ['won', 'Won', 'مكسوب'], ['lost', 'Lost', 'خسارة']];
const isDone = (v: any) => v === true || v === 1 || v === '1' || v === 'true';
const initials = (n: string) => n.split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

// "Today" home for a sales rep: follow-ups to tick off, the funnel, and deals you can move between stages (real server writes).
export function Dashboard({ entities }: { entities: Entity[] }) {
  const { money, lang } = useI18n();
  const { user } = useAuth();
  const ar = lang === 'ar';
  const [leads, setLeads] = useState<Row[] | null>(null);
  const [fus, setFus] = useState<Row[]>([]);
  const [busy, setBusy] = useState('');
  const can = (k: string) => !!entities.find((e) => e.key === k)?.roles.write.includes(user?.role ?? '');
  const load = useCallback(async () => {
    const [l, f] = await Promise.all([api<Row[]>('/e/leads'), api<Row[]>('/e/followups')]);
    setLeads(l); setFus(f);
  }, []);
  useEffect(() => { load().catch(() => setLeads([])); }, [load]);
  if (!leads) return null;
  const byId = new Map(leads.map((l) => [l.id, l]));
  const today = new Date().toISOString().slice(0, 10);
  const todo = fus.filter((f) => !isDone(f.done)).sort((a, b) => String(a.due).localeCompare(String(b.due)));
  const late = todo.filter((f) => String(f.due) < today);
  const due = todo.filter((f) => String(f.due) >= today).slice(0, 6);
  const open = leads.filter((l) => !['won', 'lost'].includes(l.status));
  const sum = (rs: Row[]) => rs.reduce((s, r) => s + (Number(r.value) || 0), 0);
  const won = leads.filter((l) => l.status === 'won');
  const funnel = STAGES.slice(0, 5).map(([k, en, a]) => { const rs = leads.filter((l) => l.status === k); return { k, label: ar ? a : en, n: rs.length, v: sum(rs) }; });
  const maxV = Math.max(1, ...funnel.map((f) => f.v));
  const hot = leads.filter((l) => ['qualified', 'proposal'].includes(l.status)).sort((a, b) => (Number(b.value) || 0) - (Number(a.value) || 0)).slice(0, 6);
  const tick = async (f: Row) => { setBusy('f' + f.id); try { await api(`/e/followups/${f.id}`, { method: 'PUT', body: { done: true } }); await load(); } finally { setBusy(''); } };
  const move = async (l: Row, status: string) => { setBusy('l' + l.id); try { await api(`/e/leads/${l.id}`, { method: 'PUT', body: { status } }); await load(); } finally { setBusy(''); } };
  const fmt = (d: string) => new Intl.DateTimeFormat(ar ? 'ar-EG' : 'en-GB', { day: '2-digit', month: 'short' }).format(new Date(d));
  const row = (f: Row, isLate: boolean) => {
    const l = byId.get(f.lead_id);
    return (
      <li key={f.id} className="flex items-start gap-3 py-3">
        <input type="checkbox" aria-label={ar ? 'تم' : 'Done'} disabled={!can('followups') || busy === 'f' + f.id} onChange={() => tick(f)} className="mt-1 h-4 w-4 cursor-pointer accent-[var(--primary)]" />
        <div className="min-w-0 flex-1"><div className="text-sm font-medium">{f.note}</div><div className="truncate text-xs text-muted-foreground">{l?.name}{l?.company ? ` · ${l.company}` : ''} · {f.channel}</div></div>
        <span className={cn('shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold', isLate ? 'bg-red-100 text-red-800' : 'bg-muted text-muted-foreground')}>{fmt(f.due)}</span>
      </li>);
  };
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div><h1 className="text-2xl font-extrabold tracking-tight">{ar ? 'مهامك اليوم' : 'Your day'}</h1><p className="text-sm text-muted-foreground">{ar ? `${todo.length} متابعات مفتوحة، ${late.length} متأخرة` : `${todo.length} follow-ups open, ${late.length} overdue`}</p></div>
        <div className="flex gap-6 text-end">
          <div><div className="text-xs text-muted-foreground">{ar ? 'قيمة الصفقات المفتوحة' : 'Open pipeline'}</div><div className="text-xl font-extrabold">{money(sum(open))}</div></div>
          <div><div className="text-xs text-muted-foreground">{ar ? 'مكسوب' : 'Won'}</div><div className="text-xl font-extrabold text-primary">{money(sum(won))}</div></div>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <section className="rounded-xl border bg-card p-4">
          <h2 className="mb-1 font-bold">{ar ? 'متابعات' : 'Follow-ups'}</h2>
          {todo.length === 0 && <p className="py-6 text-sm text-muted-foreground">{ar ? 'خلصت كل المتابعات.' : 'All caught up.'}</p>}
          {late.length > 0 && <p className="mt-2 text-xs font-bold uppercase tracking-wide text-red-700">{ar ? 'متأخرة' : 'Overdue'}</p>}
          <ul className="divide-y">{late.map((f) => row(f, true))}</ul>
          {due.length > 0 && <p className="mt-3 text-xs font-bold uppercase tracking-wide text-muted-foreground">{ar ? 'القادمة' : 'Coming up'}</p>}
          <ul className="divide-y">{due.map((f) => row(f, false))}</ul>
        </section>
        <section className="rounded-xl border bg-card p-4">
          <h2 className="mb-3 font-bold">{ar ? 'القمع' : 'Funnel'}</h2>
          <div className="space-y-2.5">
            {funnel.map((f) => (
              <div key={f.k}>
                <div className="mb-1 flex justify-between text-xs"><span className="font-semibold">{f.label} <span className="font-normal text-muted-foreground">· {f.n}</span></span><span className="tabular-nums text-muted-foreground" dir="ltr">{money(f.v)}</span></div>
                <div className="h-6 rounded bg-muted"><div className="h-6 rounded" style={{ width: `${Math.max(3, (f.v / maxV) * 100)}%`, background: f.k === 'won' ? 'var(--primary)' : '#7fb8b0' }} /></div>
              </div>))}
          </div>
        </section>
      </div>
      <section className="rounded-xl border bg-card p-4">
        <h2 className="mb-2 font-bold">{ar ? 'صفقات ساخنة' : 'Hot deals'}</h2>
        <ul className="divide-y">
          {hot.map((l) => (
            <li key={l.id} className="flex flex-wrap items-center gap-3 py-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">{initials(l.name)}</span>
              <div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold">{l.name}</div><div className="truncate text-xs text-muted-foreground">{l.company}</div></div>
              <span className="text-sm font-bold tabular-nums" dir="ltr">{money(Number(l.value) || 0)}</span>
              <select aria-label="Stage" disabled={!can('leads') || busy === 'l' + l.id} value={l.status} onChange={(e) => move(l, e.target.value)} className="h-9 cursor-pointer rounded-md border bg-card px-2 text-sm">
                {STAGES.map(([k, en, a]) => <option key={k} value={k}>{ar ? a : en}</option>)}
              </select>
            </li>))}
        </ul>
      </section>
    </div>
  );
}
