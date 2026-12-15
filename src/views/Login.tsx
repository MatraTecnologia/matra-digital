import React, { useState } from 'react';
import { login, setup, useServer } from '../server-client';
import { Banner, Btn } from '../ui/kit';

export default function Login() {
  const s = useServer();
  const [f, setF] = useState({ email: '', password: '', name: '', code: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const first = !!s.needsSetup;
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); if (busy) return; setBusy(true); setErr('');
    try { first ? await setup(f.code, f.name, f.email, f.password) : await login(f.email, f.password); }
    catch (x: any) { setErr(x.message); } finally { setBusy(false); }
  };
  return <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 16, background: 'var(--side)' }}>
    <form onSubmit={submit} className="panel" style={{ width: 'min(420px,100%)', display: 'grid', gap: 12 }}>
      <div className="brand" style={{ color: 'var(--ink)', padding: 0 }}><i style={{ color: '#fff' }}>M</i><div>Matra Digital<small>{first ? 'Primeiro acesso' : 'Entrar'}</small></div></div>
      {first && <Banner tone="acc">Use o código da variável <b>SETUP_CODE</b> (Vercel → projeto matra-digital → Settings → Environment Variables). Esta conta será a de administração.</Banner>}
      {first && <label className="f"><span>Código de primeiro acesso</span><input required autoComplete="off" value={f.code} onChange={e => setF({ ...f, code: e.target.value })} /></label>}
      {first && <label className="f"><span>Nome</span><input required value={f.name} onChange={e => setF({ ...f, name: e.target.value })} /></label>}
      <label className="f"><span>E-mail</span><input required type="email" autoComplete="username" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} /></label>
      <label className="f"><span>Senha{first && ' (mínimo de 10 caracteres)'}</span><input required type="password" minLength={first ? 10 : 1} autoComplete={first ? 'new-password' : 'current-password'} value={f.password} onChange={e => setF({ ...f, password: e.target.value })} /></label>
      {err && <Banner tone="neg">{err}</Banner>}
      <Btn kind="pri" type="submit" disabled={busy}>{busy ? 'Aguarde…' : first ? 'Criar acesso de administração' : 'Entrar'}</Btn>
    </form>
  </div>;
}
