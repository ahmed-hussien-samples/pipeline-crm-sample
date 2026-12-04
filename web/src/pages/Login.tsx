import { useEffect, useState } from 'react';
import { config } from '../../app.config.ts';
import { api } from '../lib/api.ts';
import { useAuth } from '../lib/auth.tsx';
import { useI18n } from '../lib/i18n.tsx';
import { useTheme } from '../lib/theme.tsx';
import { Button, Card, Input, Label } from '../components/ui/index.tsx';
import { Moon, Sun } from 'lucide-react';

export function Login() {
  const { t, l, lang, setLang } = useI18n();
  const { mode, toggle } = useTheme();
  const { login } = useAuth();
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const [demo, setDemo] = useState<{ email: string; role: string }[]>([]);
  useEffect(() => { api('/public').then((p) => setDemo(p.demoUsers)).catch(() => {}); }, []);
  return (
    <div className="grid min-h-full lg:grid-cols-[1fr_1.1fr]"><div className="relative flex items-center justify-center p-4">
      <div className="absolute end-3 top-3 z-10 flex gap-2">
        {config.languages.enabled.length > 1 && <Button variant="outline" size="sm" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}>{lang === 'en' ? 'العربية' : 'English'}</Button>}
        <Button variant="outline" size="sm" aria-label={t('theme')} onClick={toggle}>{mode === 'dark' ? <Sun size={16} /> : <Moon size={16} />}</Button>
      </div>
      <Card className="w-full max-w-sm p-6">
        <div className="mb-6 flex flex-col items-center gap-2 text-center">
          <img src={mode === 'dark' ? config.brand.logoDark : config.brand.logo} alt="" className="h-14 w-14" />
          <h1 className="text-xl font-semibold">{l(config.brand.name)}</h1>
          <p className="text-sm text-muted-foreground">{l(config.brand.tagline)}</p>
        </div>
        <form className="space-y-4" onSubmit={async (e) => { e.preventDefault(); setBusy(true); setErr(''); try { await login(email, password); } catch (x: any) { setErr(x.message); } finally { setBusy(false); } }}>
          <div><Label>{t('email')}</Label><Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" dir="ltr" /></div>
          <div><Label>{t('password')}</Label><Input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" dir="ltr" /></div>
          {err && <p className="text-sm text-danger" role="alert">{err}</p>}
          <Button className="w-full" disabled={busy}>{t('signIn')}</Button>
        </form>
        {demo.length > 0 && (
          <div className="mt-5 border-t pt-4 text-xs text-muted-foreground">
            <p className="mb-2 font-medium">{t('demoLogins')}</p>
            <ul className="space-y-1">{demo.map((d) => (
              <li key={d.email}><button type="button" className="cursor-pointer underline" dir="ltr" onClick={() => { setEmail(d.email); setPassword('demo1234'); }}>{d.email}</button> <span className="opacity-70">({config.roles.find((r) => r.key === d.role)?.label[lang] ?? d.role})</span></li>))}</ul>
          </div>)}
      </Card>
    </div>
    <div className="hidden flex-col justify-center gap-4 bg-primary p-12 text-primary-foreground lg:flex">
      <p className="text-4xl font-extrabold leading-tight">{l({ en: 'Know who to call next.', ar: 'اعرف مين تكلمه بعد كده.' })}</p>
      <div className="max-w-md space-y-2">{[['New', 38], ['Contacted', 30], ['Qualified', 22], ['Proposal', 14], ['Won', 8]].map(([k, w]) => (<div key={k as string} className="flex items-center gap-3 text-sm"><span className="w-20 shrink-0 opacity-90">{k}</span><div className="h-5 rounded bg-white/90" style={{ width: `${(w as number) * 2.4}%` }} /></div>))}</div>
      <p className="text-sm opacity-80">{l({ en: 'Sample pipeline with made-up leads.', ar: 'نموذج قمع مبيعات ببيانات تجريبية.' })}</p>
    </div></div>
  );
}
