import React, { useMemo, useState } from 'react';
import { Wand2, FilePlus2, CopyPlus, Lock, Unlock, RefreshCw, Eye, Copy, Plus, Trash2, ChevronLeft, ChevronRight, Save, Send, AlertTriangle, Smartphone, Monitor, CheckCheck } from 'lucide-react';
import { useApp } from '../ui/ctx';
import { Badge, Banner, Btn, Dialog, Drawer, Empty, Field, Money, Seg, useOnce } from '../ui/kit';
import { useStore, update, getState, generateBatch, audit, me, can } from '../store';
import { Operation, newOperation, duplicateOperation, sectionBody, lexicon, pendencias, trackedLink, sensitiveInUrl, slots, defaultCampaigns, LexKey, parseRequest } from '../lib/operation';
import { addDays, brlFmt, dateBR, parseBRL, todaySP, uid } from '../lib/format';
import { StatusBadge, ScriptDrawer, approve } from './ContentShared';

const STEPS = ['A. Estratégia', 'B. Produto e oferta', 'C. Funil e checkout', 'D. Conteúdo', 'E. Campanhas', 'F. Conferência'];
const EXAMPLE = 'Crie uma operação de corrida para iniciantes que querem completar os primeiros 5 km. Produto de R$ 29,90, checkout direto, dois vídeos por dia durante sete dias e campanhas de público aberto.';

export function createOperationFromText(text: string, pageIds: string[], inicio = todaySP(), novaPagina?: string): Operation {
  const pid = novaPagina ? uid('pg') : null;
  const op = newOperation({ text, pageIds: pid ? [pid, ...pageIds] : pageIds, inicio, responsavel: me(getState()).nome });
  update(d => {
    if (pid) { d.pages.push({ id: pid, nome: novaPagina!, nicho: op.strategy.nicho, status: 'ativa', seguidores: null, nota: 'Criada pela operação (rascunho)', productIds: [op.productId] }); audit(d, { acao: 'Criar página', alvo: novaPagina!, motivo: 'Criar operação', anterior: '—', proposto: 'ativa (rascunho)', efeito: 'Local' }); }
    d.ops.unshift(op);
    d.products.push({ id: op.productId, nome: op.product.nome, nicho: op.strategy.nicho, subcategoria: op.strategy.subcategoria, status: 'rascunho', precoCents: op.funnel.precoCents, opId: op.id });
    audit(d, { acao: 'Criar operação', alvo: op.nome, motivo: text ? 'Pedido em texto' : 'Criação manual', anterior: '—', proposto: 'rascunho', efeito: 'Local' });
  });
  return op;
}

export default function Wizard() {
  const { params, setParams } = useApp();
  const opId = params.opId;
  const op = useStore(s => s.ops.find(o => o.id === opId));
  if (!op) return <Start onOpen={id => setParams({ opId: id })} />;
  return <Steps op={op} />;
}

function Start({ onOpen }: { onOpen: (id: string) => void }) {
  const { toast } = useApp();
  const pages = useStore(s => s.pages);
  const ops = useStore(s => s.ops);
  const allowed = useStore(s => can(s, 'criar-operacao'));
  const [text, setText] = useState(EXAMPLE);
  const [sel, setSel] = useState<string[]>([]);
  const [novaPg, setNovaPg] = useState(true);
  const [nomePg, setNomePg] = useState('');
  const sugestao = 'Página ' + lexicon(parseRequest(text).lex).subcategoria.split(' — ')[0] + ' ' + (parseRequest(text).lex === 'corrida' ? '5K' : 'nova');
  const [dup, setDup] = useState<{ src: string; sub: string; lex: LexKey; pages: string[] }>({ src: ops[0]?.id ?? '', sub: 'Corrida — 10 km', lex: 'corrida', pages: ['pg-iron'] });
  const once = useOnce();
  const drafts = ops.filter(o => o.status !== 'aprovada');
  return <>
    {!allowed && <Banner tone="warn">Seu papel não permite criar operações. Troque o usuário em Configurações → Equipe.</Banner>}
    <div className="grid" style={{ gridTemplateColumns: 'minmax(0,1.4fr) minmax(0,1fr)' }}>
      <section className="panel" style={{ gridColumn: '1 / -1' }}>
        <header><h2>Descreva a operação</h2><Badge tone="sim">Gerador local (demonstração)</Badge></header>
        <textarea aria-label="Pedido da operação" value={text} onChange={e => setText(e.target.value)} style={{ minHeight: 110, fontSize: 16 }} />
        <div className="row" style={{ marginTop: 8 }}><label className="row small"><input type="checkbox" checked={novaPg} onChange={e => setNovaPg(e.target.checked)} />Criar uma nova página para esta operação</label>{novaPg && <input aria-label="Nome da nova página" value={nomePg} placeholder={sugestao} onChange={e => setNomePg(e.target.value)} style={{ width: 240 }} />}</div>
        <div className="row" style={{ marginTop: 8 }}><span className="small muted">Páginas existentes:</span>{pages.map(p => <label key={p.id} className="row small"><input type="checkbox" checked={sel.includes(p.id)} onChange={e => setSel(s => e.target.checked ? [...s, p.id] : s.filter(x => x !== p.id))} />{p.nome}{p.status === 'planejada' && <Badge>planejada</Badge>}</label>)}</div>
        <div className="row" style={{ marginTop: 10 }}>
          <Btn kind="pri" disabled={!text.trim() || !allowed || once.busy || (!novaPg && !sel.length)} onClick={() => once.run(() => { const op = createOperationFromText(text, sel, todaySP(), novaPg ? (nomePg.trim() || sugestao) : undefined); toast('Pedido interpretado. Confira os campos marcados como inferidos.'); onOpen(op.id); })}><Wand2 size={16} />Interpretar pedido</Btn>
          <Btn disabled={!allowed} onClick={() => { const op = createOperationFromText('', sel, todaySP(), novaPg ? (nomePg.trim() || 'Nova página') : undefined); onOpen(op.id); }}><FilePlus2 size={16} />Criação manual</Btn>
        </div>
      </section>
      <section className="panel">
        <header><h2>Duplicar uma operação existente</h2></header>
        <p className="small muted">Preserva modelos e regras. Cria novos IDs, zera gasto, vendas e publicações e exige revisão de destinos, rastreamento e orçamento.</p>
        <div className="fields">
          <Field label="Operação de origem"><select value={dup.src} onChange={e => setDup({ ...dup, src: e.target.value })}>{ops.map(o => <option key={o.id} value={o.id}>{o.nome}</option>)}</select></Field>
          <Field label="Nova subcategoria"><input value={dup.sub} onChange={e => setDup({ ...dup, sub: e.target.value })} /></Field>
          <Field label="Modelo de conteúdo"><select value={dup.lex} onChange={e => setDup({ ...dup, lex: e.target.value as LexKey })}><option value="corrida">Corrida</option><option value="musculacao">Musculação</option><option value="futsal">Futsal</option><option value="fe">Conteúdo cristão</option><option value="generico">Genérico</option></select></Field>
          <Field label="Página de destino"><select value={dup.pages[0]} onChange={e => setDup({ ...dup, pages: [e.target.value] })}>{pages.map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}</select></Field>
        </div>
        <Btn style={{ marginTop: 10 }} disabled={!dup.src || !allowed || once.busy} onClick={() => once.run(() => {
          const src = getState().ops.find(o => o.id === dup.src)!;
          const c = duplicateOperation(src, { subcategoria: dup.sub, pageIds: dup.pages, inicio: todaySP(), lex: dup.lex });
          update(d => { d.ops.unshift(c); d.products.push({ id: c.productId, nome: c.product.nome + ' (cópia)', nicho: c.strategy.nicho, subcategoria: dup.sub, status: 'rascunho', precoCents: c.funnel.precoCents, opId: c.id }); audit(d, { acao: 'Duplicar operação', alvo: src.nome, motivo: `Nova subcategoria: ${dup.sub}`, anterior: src.id, proposto: c.id, efeito: 'Local' }); });
          toast('Operação duplicada sem gasto, vendas ou publicações. Revise destinos, rastreamento e orçamento.', 'warn'); onOpen(c.id);
        })}><CopyPlus size={16} />Duplicar</Btn>
      </section>
      <section className="panel">
        <header><h2>Rascunhos em andamento</h2></header>
        {drafts.length ? <div className="queue">{drafts.map(o => <button key={o.id} className="qitem" onClick={() => onOpen(o.id)}><Badge tone={o.status === 'em-revisao' ? 'warn' : 'neutral'}>{o.status === 'em-revisao' ? 'Em revisão' : 'Rascunho'}</Badge><span><b>{o.nome}</b><span className="small muted">Etapa {STEPS[o.step]} · {o.origem}</span></span><ChevronRight size={16} /></button>)}</div> : <p className="muted">Nenhum rascunho.</p>}
      </section>
    </div>
  </>;
}

function useOp(op: Operation) {
  return (fn: (o: Operation) => void) => update(d => { const o = d.ops.find(x => x.id === op.id)!; fn(o); o.updatedAt = new Date().toISOString(); });
}

function Steps({ op }: { op: Operation }) {
  const { setParams, toast } = useApp();
  const set = useOp(op);
  const step = op.step;
  const pend = pendencias(op);
  const go = (n: number) => set(o => { o.step = Math.max(0, Math.min(5, n)); });
  const pct = Math.round(((step + 1) / STEPS.length) * 100);
  return <>
    <div className="row between" style={{ marginBottom: 10 }}>
      <div><Btn sm kind="ghost" onClick={() => setParams({})}><ChevronLeft size={15} />Operações em rascunho</Btn> <b>{op.nome}</b> <Badge tone={op.status === 'rascunho' ? 'neutral' : op.status === 'em-revisao' ? 'warn' : 'pos'}>{op.status === 'rascunho' ? 'Rascunho' : op.status === 'em-revisao' ? 'Em revisão' : 'Aprovada'}</Badge>{op.origem === 'duplicacao' && <Badge tone="acc">Duplicada</Badge>}</div>
      <div className="row small muted"><span aria-live="polite">Salvo automaticamente · {new Date(op.updatedAt).toLocaleTimeString('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit' })}</span><span>{pct}%</span></div>
    </div>
    <nav className="steps" aria-label="Etapas">{STEPS.map((s, i) => <button key={s} aria-current={i === step ? 'step' : undefined} className={i < step ? 'done' : ''} onClick={() => go(i)}><b>{i < step ? 'Concluída' : i === step ? 'Atual' : 'Próxima'}{pend.some(p => p.etapa === i && p.bloqueia) ? ' · pendência' : ''}</b>{s}</button>)}</nav>
    {op.pedido && <Banner tone="acc"><b>Pedido:</b> “{op.pedido}” <span className="small">Campos com <Badge tone="warn">inferido — confira</Badge> foram deduzidos e podem ser corrigidos.</span></Banner>}
    {step === 0 && <StepStrategy op={op} />}
    {step === 1 && <StepProduct op={op} />}
    {step === 2 && <StepFunnel op={op} />}
    {step === 3 && <StepContent op={op} />}
    {step === 4 && <StepCampaigns op={op} />}
    {step === 5 && <StepReview op={op} />}
    <div className="row between" style={{ marginTop: 16 }}>
      <Btn disabled={step === 0} onClick={() => go(step - 1)}><ChevronLeft size={16} />Etapa anterior</Btn>
      <Btn onClick={() => toast('Rascunho salvo neste navegador.')}><Save size={16} />Salvar rascunho</Btn>
      {step < 5 ? <Btn kind="pri" onClick={() => go(step + 1)}>Próxima etapa<ChevronRight size={16} /></Btn> : <span />}
    </div>
  </>;
}

function StepStrategy({ op }: { op: Operation }) {
  const set = useOp(op);
  const users = useStore(s => s.users);
  const inf = (k: string) => op.inferidos.includes(k);
  const fld = (k: keyof Operation['strategy'], label: string, area = false) => <Field label={label} inferred={inf(k)}>
    {area ? <textarea className={inf(k) ? 'inferred' : ''} value={op.strategy[k] as string} onChange={e => set(o => { (o.strategy as any)[k] = e.target.value; o.inferidos = o.inferidos.filter(x => x !== k); })} />
      : <input className={inf(k) ? 'inferred' : ''} value={op.strategy[k] as string} onChange={e => set(o => { (o.strategy as any)[k] = e.target.value; o.inferidos = o.inferidos.filter(x => x !== k); })} />}</Field>;
  const CANAIS = ['Instagram Reels', 'TikTok', 'YouTube Shorts', 'Facebook'];
  return <section className="panel">
    <div className="fields">{fld('nicho', 'Nicho')}{fld('subcategoria', 'Subcategoria')}{fld('publico', 'Público')}{fld('problema', 'Problema', true)}{fld('beneficio', 'Benefício', true)}{fld('identidade', 'Identidade da página')}{fld('tom', 'Tom de voz')}
      <Field label="Responsável"><select value={op.strategy.responsavel} onChange={e => set(o => { o.strategy.responsavel = e.target.value; })}>{users.map(u => <option key={u.id}>{u.nome}</option>)}</select></Field></div>
    <div className="row" style={{ marginTop: 10 }}><span className="small muted">Canais:</span>{CANAIS.map(c => <label key={c} className="row small"><input type="checkbox" checked={op.strategy.canais.includes(c)} onChange={e => set(o => { o.strategy.canais = e.target.checked ? [...o.strategy.canais, c] : o.strategy.canais.filter(x => x !== c); })} />{c}</label>)}</div>
    <h3 style={{ fontSize: 15 }}>Três ângulos de oferta</h3>
    <div className="grid g3">{op.strategy.angulos.map((a, i) => <div key={i} className={'card ' + (op.strategy.angulo === i ? 'on' : '')} role="radio" aria-checked={op.strategy.angulo === i} tabIndex={0} onKeyDown={e => e.key === 'Enter' && set(o => { o.strategy.angulo = i; o.funnel.titulo = a.gancho; })} onClick={() => set(o => { o.strategy.angulo = i; o.funnel.titulo = a.gancho; })} style={{ cursor: 'pointer' }}>
      <b>{a.titulo}</b><p className="small">{a.tese}</p><p className="small muted">Gancho: “{a.gancho}”</p></div>)}</div>
    <h3 style={{ fontSize: 15 }}>Hipóteses que precisam de validação</h3>
    <textarea value={op.strategy.hipoteses.join('\n')} onChange={e => set(o => { o.strategy.hipoteses = e.target.value.split('\n'); })} aria-label="Hipóteses" />
    <p className="small muted">Nenhuma pesquisa de mercado ou depoimento foi inventado. As hipóteses viram testes no Hermes.</p>
  </section>;
}

function StepProduct({ op }: { op: Operation }) {
  const set = useOp(op);
  const { copy, toast } = useApp();
  const [cmp, setCmp] = useState<{ id: string; v: number } | null>(null);
  const [preview, setPreview] = useState(false);
  const md = () => `# ${op.product.nome}\n\n${op.product.descricao}\n\n**Promessa:** ${op.product.promessa}\n\n${op.product.sections.map(s => `## ${s.title}\n\n${s.body}`).join('\n\n')}`;
  const sec = cmp ? op.product.sections.find(s => s.id === cmp.id) : null;
  return <section className="panel">
    {op.product.revisaoHumana.map(r => <Banner key={r} tone="warn"><b>Revisão humana antes da publicação.</b> {r}</Banner>)}
    <div className="fields">
      <Field label="Nome do produto"><select value={op.product.nome} onChange={e => set(o => { o.product.nome = e.target.value; })}>{op.product.nomes.map(n => <option key={n}>{n}</option>)}</select></Field>
      <Field label="Ou digite outro nome"><input value={op.product.nome} onChange={e => set(o => { o.product.nome = e.target.value; })} /></Field>
      <Field label="Formato"><input value={op.product.formato} onChange={e => set(o => { o.product.formato = e.target.value; })} /></Field>
    </div>
    <div className="grid g2" style={{ marginTop: 10 }}>
      <Field label="Descrição"><textarea value={op.product.descricao} onChange={e => set(o => { o.product.descricao = e.target.value; })} /></Field>
      <Field label="Promessa verificável" hint="Algo que o comprador consegue conferir no material; nunca garantia de resultado individual."><textarea value={op.product.promessa} onChange={e => set(o => { o.product.promessa = e.target.value; })} /></Field>
    </div>
    <div className="row between" style={{ marginTop: 14 }}><h3 style={{ fontSize: 15, margin: 0 }}>Estrutura e conteúdo</h3><div className="row"><Btn sm onClick={() => setPreview(true)}><Eye size={14} />Visualizar</Btn><Btn sm onClick={() => copy(md(), 'Material em Markdown')}><Copy size={14} />Exportar (Markdown)</Btn></div></div>
    {op.product.sections.map((s, i) => <div key={s.id} className="card" style={{ marginTop: 8 }}>
      <div className="row between"><b>{s.title}</b><div className="row">{s.locked && <Badge tone="pos">Aprovado e bloqueado</Badge>}
        <Btn sm disabled={s.locked} onClick={() => set(o => { const x = o.product.sections[i]; x.variant++; x.body = sectionBody(lexicon(o.lexicon), x.title, o.product.nome, x.variant, i); x.versions.push(x.body); })}><RefreshCw size={13} />Regenerar trecho</Btn>
        <Btn sm onClick={() => set(o => { o.product.sections[i].locked = !o.product.sections[i].locked; })}>{s.locked ? <><Unlock size={13} />Desbloquear</> : <><Lock size={13} />Aprovar e bloquear</>}</Btn>
        <Btn sm disabled={s.versions.length < 2} onClick={() => setCmp({ id: s.id, v: 0 })}>Comparar versões ({s.versions.length})</Btn></div></div>
      <textarea aria-label={`Conteúdo: ${s.title}`} disabled={s.locked} value={s.body} onChange={e => set(o => { o.product.sections[i].body = e.target.value; })} style={{ marginTop: 6 }} />
    </div>)}
    <Btn sm style={{ marginTop: 8 }} onClick={() => set(o => { o.product.sections.push({ id: uid('sec'), title: 'Nova seção', body: '', locked: false, versions: [''], variant: 0 }); })}><Plus size={14} />Adicionar seção</Btn>
    <Dialog open={!!sec} title={`Comparar versões — ${sec?.title}`} onClose={() => setCmp(null)}>{sec && cmp && <>
      <label className="f"><span>Versão anterior</span><select value={cmp.v} onChange={e => setCmp({ ...cmp, v: +e.target.value })}>{sec.versions.map((_, i) => <option key={i} value={i}>Versão {i + 1}</option>)}</select></label>
      <div className="grid g2 small" style={{ marginTop: 8 }}><div className="card"><b>Versão {cmp.v + 1}</b><p>{sec.versions[cmp.v]}</p></div><div className="card on"><b>Atual</b><p>{sec.body}</p></div></div>
      <Btn sm style={{ marginTop: 8 }} disabled={sec.locked} onClick={() => { set(o => { const x = o.product.sections.find(y => y.id === sec.id)!; x.body = x.versions[cmp.v]; }); toast('Versão restaurada.'); setCmp(null); }}>Restaurar esta versão</Btn></>}
    </Dialog>
    <Drawer open={preview} title="Prévia do material" onClose={() => setPreview(false)}><div className="desk"><h2 style={{ marginTop: 0 }}>{op.product.nome}</h2><p>{op.product.descricao}</p><p><i>{op.product.promessa}</i></p>{op.product.sections.map(s => <div key={s.id}><h3>{s.title}</h3><p>{s.body}</p></div>)}</div></Drawer>
  </section>;
}

function StepFunnel({ op }: { op: Operation }) {
  const set = useOp(op);
  const { copy } = useApp();
  const [dev, setDev] = useState<'cel' | 'desk'>('cel');
  const f = op.funnel;
  const liquido = f.taxaModo === 'liquido' ? f.liquidoCents : f.taxaCents != null ? f.precoCents - f.taxaCents : null;
  const code = 'op-' + op.id.slice(-5);
  const links = f.checkoutUrl ? [['Anúncio pago (Meta)', 'meta', 'pago'], ['Instagram orgânico', 'instagram', 'organico'], ['TikTok orgânico', 'tiktok', 'organico'], ['Link na bio', 'bio', 'organico']].map(([l, s, m]) => ({ l, url: trackedLink(f.checkoutUrl, { source: s, medium: m, campaign: code, product: op.productId }) })) : [];
  const Preview = () => <div className={dev === 'cel' ? 'phone' : 'desk'}>
    {f.paginaVendas && <><h3 style={{ marginTop: 0 }}>{f.titulo}</h3><ul>{f.beneficios.map(b => <li key={b}>{b}</li>)}</ul><p>{f.textoOferta}</p>{f.faq.map(q => <details key={q.q}><summary>{q.q}</summary><p>{q.a}</p></details>)}<hr /></>}
    <b>Checkout — {op.product.nome}</b><p style={{ fontSize: 22, margin: '6px 0' }}>{brlFmt(f.precoCents)}</p>
    {f.bump.ativo && <label className="row small" style={{ border: '1px dashed #999', padding: 6, borderRadius: 6 }}><input type="checkbox" readOnly /> Adicionar {f.bump.nome} por {brlFmt(f.bump.precoCents)}</label>}
    <div className="preview-pay" style={{ marginTop: 8 }}>{f.cta} — prévia: não processa pagamentos</div>
    {f.upsell.ativo && <p className="small">Após a compra: oferta de {f.upsell.nome} ({brlFmt(f.upsell.precoCents)})</p>}
  </div>;
  return <section className="panel">
    <div className="grid g2">
      <div className="stack-sm">
        <div className="f"><span>Modelo de funil</span><Seg label="Modelo de funil" value={f.modo} onChange={v => set(o => { o.funnel.modo = v; })} opts={[{ id: 'anuncio-checkout', label: 'Anúncio → checkout' }, { id: 'conteudo-checkout', label: 'Conteúdo → checkout' }]} /></div>
        <label className="row small"><input type="checkbox" checked={f.paginaVendas} onChange={e => set(o => { o.funnel.paginaVendas = e.target.checked; })} />Página de vendas intermediária (opcional)</label>
        <Field label="Título"><input value={f.titulo} onChange={e => set(o => { o.funnel.titulo = e.target.value; })} /></Field>
        <Field label="Benefícios (um por linha)"><textarea value={f.beneficios.join('\n')} onChange={e => set(o => { o.funnel.beneficios = e.target.value.split('\n'); })} /></Field>
        <Field label="Texto da oferta"><textarea value={f.textoOferta} onChange={e => set(o => { o.funnel.textoOferta = e.target.value; })} /></Field>
        <div><span className="small muted">Perguntas frequentes</span>{f.faq.map((q, i) => <div key={i} className="grid g2" style={{ marginTop: 4 }}><input aria-label="Pergunta" value={q.q} onChange={e => set(o => { o.funnel.faq[i].q = e.target.value; })} /><input aria-label="Resposta" value={q.a} onChange={e => set(o => { o.funnel.faq[i].a = e.target.value; })} /></div>)}</div>
        <Field label="Chamada para ação"><input value={f.cta} onChange={e => set(o => { o.funnel.cta = e.target.value; })} /></Field>
        <div className="fields">
          <Field label="Preço" inferred={op.inferidos.includes('preco')}><input inputMode="decimal" defaultValue={(f.precoCents / 100).toFixed(2).replace('.', ',')} onBlur={e => { const v = parseBRL(e.target.value); if (v != null) set(o => { o.funnel.precoCents = v; o.inferidos = o.inferidos.filter(x => x !== 'preco'); }); }} /></Field>
          <Field label="Informar"><select value={f.taxaModo} onChange={e => set(o => { o.funnel.taxaModo = e.target.value as any; })}><option value="taxa">Taxa do checkout</option><option value="liquido">Valor líquido informado</option></select></Field>
          <Field label={f.taxaModo === 'taxa' ? 'Taxa (R$)' : 'Líquido (R$)'}><input inputMode="decimal" placeholder="pendente" defaultValue={(f.taxaModo === 'taxa' ? f.taxaCents : f.liquidoCents) != null ? (((f.taxaModo === 'taxa' ? f.taxaCents : f.liquidoCents)!) / 100).toFixed(2).replace('.', ',') : ''} key={f.taxaModo} onBlur={e => { const v = parseBRL(e.target.value); set(o => { if (o.funnel.taxaModo === 'taxa') o.funnel.taxaCents = v; else o.funnel.liquidoCents = v; }); }} /></Field>
        </div>
        <p className="small muted">Líquido por pedido: {liquido == null ? 'pendente' : brlFmt(liquido)}{f.taxaModo === 'liquido' ? ' (informado — a taxa não será descontada de novo)' : ''}</p>
        <div className="card"><label className="row"><input type="checkbox" checked={f.bump.ativo} onChange={e => set(o => { o.funnel.bump.ativo = e.target.checked; })} /><b>Oferta adicional no checkout</b></label>{f.bump.ativo && <div className="grid g2"><input aria-label="Nome do adicional" value={f.bump.nome} onChange={e => set(o => { o.funnel.bump.nome = e.target.value; })} /><input aria-label="Preço do adicional" defaultValue={(f.bump.precoCents / 100).toFixed(2).replace('.', ',')} onBlur={e => { const v = parseBRL(e.target.value); if (v != null) set(o => { o.funnel.bump.precoCents = v; }); }} /></div>}</div>
        <div className="card"><label className="row"><input type="checkbox" checked={f.upsell.ativo} onChange={e => set(o => { o.funnel.upsell.ativo = e.target.checked; })} /><b>Oferta pós-compra</b></label>{f.upsell.ativo && <div className="grid g2"><input aria-label="Nome da oferta pós-compra" value={f.upsell.nome} onChange={e => set(o => { o.funnel.upsell.nome = e.target.value; })} /><input aria-label="Preço da oferta pós-compra" defaultValue={(f.upsell.precoCents / 100).toFixed(2).replace('.', ',')} onBlur={e => { const v = parseBRL(e.target.value); if (v != null) set(o => { o.funnel.upsell.precoCents = v; }); }} /></div>}</div>
        <div className="card"><label className="row"><input type="checkbox" checked={f.encaminhamento.ativo} onChange={e => set(o => { o.funnel.encaminhamento.ativo = e.target.checked; })} /><b>Assinatura ou encaminhamento</b></label>
          {f.encaminhamento.ativo && <><select value={f.encaminhamento.destino} onChange={e => set(o => { o.funnel.encaminhamento.destino = e.target.value as any; })}><option value="">Escolher destino</option><option>Spotform</option><option>CRM</option><option>Louvor Flow</option><option>Agência</option></select><p className="small muted">Registrado como oportunidade. Não soma à receita do Digital nem é contado em dois braços.</p></>}</div>
      </div>
      <div>
        <div className="row between"><b>Prévia</b><Seg label="Dispositivo" value={dev} onChange={setDev} opts={[{ id: 'cel', label: 'Celular' }, { id: 'desk', label: 'Desktop' }]} /></div>
        <div style={{ marginTop: 8 }}><Preview /></div>
        <Field label="URL do checkout externo"><input placeholder="https://..." value={f.checkoutUrl} onChange={e => set(o => { o.funnel.checkoutUrl = e.target.value.trim(); const code2 = 'op-' + o.id.slice(-5); o.campaigns = o.campaigns.map(c => ({ ...c, url: trackedLink(o.funnel.checkoutUrl || 'https://checkout.exemplo/[associar]', { source: 'meta', medium: 'pago', campaign: code2, content: c.id.slice(-6), product: o.productId }) })); })} /></Field>
        {links.length ? <div className="stack-sm" style={{ marginTop: 8 }}>{links.map(l => { const s = sensitiveInUrl(l.url); return <div key={l.l} className="card small"><div className="row between"><b>{l.l}</b><Btn sm onClick={() => copy(l.url, 'Link')}><Copy size={13} />Copiar</Btn></div><code style={{ wordBreak: 'break-all' }}>{l.url}</code>{s.length > 0 && <div className="neg"><AlertTriangle size={13} /> Termo sensível: {s.join(', ')}</div>}</div>; })}<p className="small muted">Parâmetros neutros: origem, meio, código da operação e ID do produto. Sem crença, saúde ou dado pessoal.</p></div> : <p className="small warn">Associe a URL do checkout para gerar links rastreáveis.</p>}
      </div>
    </div>
  </section>;
}

function StepContent({ op }: { op: Operation }) {
  const set = useOp(op);
  const { toast, go } = useApp();
  const pages = useStore(s => s.pages);
  const items = useStore(s => s.content.filter(c => c.opId === op.id && !c.parentId));
  const ownKeys = useStore(s => new Set(s.content.filter(c => c.status !== 'cancelado' && c.opId === op.id).map(c => c.slotKey)));
  const otherKeys = useStore(s => new Set(s.content.filter(c => c.status !== 'cancelado' && c.opId !== op.id).map(c => c.slotKey)));
  const [selIds, setSelIds] = useState<string[]>([]);
  const [open, setOpen] = useState<string | null>(null);
  const [falha, setFalha] = useState(false);
  const [confirmAprov, setConfirmAprov] = useState(false);
  const once = useOnce();
  const c = op.content;
  const ss = slots(c.pageIds, c.inicio, c.dias, c.porDia);
  const own = ss.filter(s => ownKeys.has(s.key)).length;
  const other = ss.filter(s => otherKeys.has(s.key)).length;
  const aprovados = items.filter(i => i.status === 'aprovado').length;
  const run = (regenerarAprovadas = false) => once.run(() => {
    let r: ReturnType<typeof generateBatch> | null = null;
    update(d => { const o = d.ops.find(x => x.id === op.id)!; r = generateBatch(d, o, { falharUma: falha, regenerarAprovadas }); o.gerado = true; audit(d, { acao: 'Gerar lote de roteiros', alvo: o.nome, motivo: 'Etapa D', anterior: '—', proposto: `${r!.criadas} novas`, efeito: 'Local (rascunhos)' }); });
    const x = r!;
    toast(`${x.criadas} roteiros criados · ${x.existentes} vagas já existiam · ${x.regeneradas} refeitos · ${x.preservadasAprovadas} aprovados preservados${x.falhas ? ` · ${x.falhas} falha(s)` : ''}.`, x.falhas ? 'warn' : 'ok');
  });
  return <section className="panel">
    <div className="fields">
      <Field label="Dias" inferred={op.inferidos.includes('dias')}><input type="number" min={1} max={60} value={c.dias} onChange={e => set(o => { o.content.dias = Math.max(1, +e.target.value || 1); o.inferidos = o.inferidos.filter(x => x !== 'dias'); })} /></Field>
      <Field label="Vídeos por página por dia" inferred={op.inferidos.includes('porDia')}><input type="number" min={1} max={10} value={c.porDia} onChange={e => set(o => { o.content.porDia = Math.max(1, +e.target.value || 1); o.inferidos = o.inferidos.filter(x => x !== 'porDia'); })} /></Field>
      <Field label="Início"><input type="date" value={c.inicio} onChange={e => set(o => { o.content.inicio = e.target.value; })} /></Field>
      <Field label="Custo estimado por peça (opcional)"><input inputMode="decimal" placeholder="desconhecido" defaultValue={c.custoUnitCents != null ? (c.custoUnitCents / 100).toFixed(2).replace('.', ',') : ''} onBlur={e => { const v = parseBRL(e.target.value); set(o => { o.content.custoUnitCents = v; }); }} /></Field>
    </div>
    <div className="row" style={{ marginTop: 8 }}><span className="small muted">Páginas:</span>{pages.map(p => <label key={p.id} className="row small"><input type="checkbox" checked={c.pageIds.includes(p.id)} onChange={e => set(o => { o.content.pageIds = e.target.checked ? [...o.content.pageIds, p.id] : o.content.pageIds.filter(x => x !== p.id); })} />{p.nome}</label>)}</div>
    <div className="banner acc" style={{ marginTop: 10 }}><div>
      <b>{ss.length} roteiros</b> = {c.pageIds.length} página(s) × {c.dias} dias × {c.porDia} por dia · prazo {dateBR(c.inicio)} a {dateBR(addDays(c.inicio, c.dias - 1))} · custo estimado {c.custoUnitCents != null ? brlFmt(c.custoUnitCents * ss.length) : 'desconhecido'} · {own > 0 && <><b>{own}</b> já gerada(s) nesta operação (não serão duplicadas) · </>}{other > 0 ? <span className="warn"><b>{other}</b> vaga(s) da página já ocupada(s) por outra operação: serão ignoradas</span> : 'nenhuma duplicidade com outras operações'}.
    </div></div>
    <div className="row" style={{ marginTop: 8 }}>
      <Btn kind="pri" disabled={once.busy || !ss.length} onClick={() => run()}><Wand2 size={16} />{op.gerado ? 'Gerar novamente / tentar falhas' : 'Gerar roteiros (rascunho)'}</Btn>
      {aprovados > 0 && <Btn onClick={() => setConfirmAprov(true)}>Regenerar incluindo aprovados…</Btn>}
      <label className="row small muted"><input type="checkbox" checked={falha} onChange={e => setFalha(e.target.checked)} />Simular falha em 1 item (teste de nova tentativa)</label>
    </div>
    {items.length > 0 && <>
      <div className="row between" style={{ marginTop: 14 }}><b>{items.length} peças desta operação</b><div className="row">
        <Btn sm onClick={() => setSelIds(selIds.length ? [] : items.filter(i => i.status === 'em-revisao').map(i => i.id))}>{selIds.length ? 'Limpar seleção' : 'Selecionar em revisão'}</Btn>
        <Btn sm disabled={!selIds.length} onClick={() => { const n = approve(selIds); setSelIds([]); toast(`${n} aprovada(s) em lote.`); }}><CheckCheck size={14} />Aprovar selecionadas</Btn>
        <Btn sm onClick={() => go('conteudo', { params: { tab: 'fila' } })}>Abrir no estúdio</Btn></div></div>
      <div className="tw" style={{ marginTop: 6, maxHeight: 420, overflowY: 'auto' }}><table><thead><tr><th></th><th>Dia</th><th>Página</th><th>Gancho</th><th>Conteúdo</th><th>Geração</th></tr></thead><tbody>
        {items.sort((a, b) => a.slotKey.localeCompare(b.slotKey)).map(i => <tr key={i.id} className="click" onClick={() => setOpen(i.id)}>
          <td onClick={e => e.stopPropagation()}><input type="checkbox" aria-label="Selecionar" checked={selIds.includes(i.id)} onChange={e => setSelIds(s => e.target.checked ? [...s, i.id] : s.filter(x => x !== i.id))} /></td>
          <td className="num">{dateBR(i.date).slice(0, 5)} #{i.n}</td><td className="small">{pages.find(p => p.id === i.pageId)?.nome}</td><td>{i.script.gancho}{i.editado && <Badge tone="acc">editado</Badge>}</td><td><StatusBadge s={i.status} /></td><td className="small">{i.gen.estado === 'falhou' ? <span className="neg">{i.gen.erro}</span> : 'Concluída'}</td></tr>)}
      </tbody></table></div></>}
    <ScriptDrawer id={open} onClose={() => setOpen(null)} />
    <Dialog open={confirmAprov} title="Regenerar peças aprovadas?" onClose={() => setConfirmAprov(false)} actions={<><Btn onClick={() => setConfirmAprov(false)}>Cancelar</Btn><Btn kind="pri" onClick={() => { setConfirmAprov(false); run(true); }}>Confirmar</Btn></>}>
      <p>{aprovados} peça(s) aprovada(s) voltarão para revisão com nova versão. Peças agendadas não são alteradas.</p></Dialog>
  </section>;
}

function StepCampaigns({ op }: { op: Operation }) {
  const set = useOp(op);
  const pages = useStore(s => s.pages);
  const items = useStore(s => s.content.filter(c => c.opId === op.id && c.status !== 'cancelado'));
  return <section className="panel">
    <Banner tone="acc">Campanhas ficam em rascunho. Nenhuma é enviada à conta de anúncios: o conector de mídia está indisponível.</Banner>
    {op.campaigns.map((c, i) => { const s = sensitiveInUrl(c.url); const upd = (fn: (x: typeof c) => void) => set(o => fn(o.campaigns[i])); return <div key={c.id} className="card" style={{ marginBottom: 10 }}>
      <div className="row between"><b>{c.nome}</b><Btn sm kind="danger" onClick={() => set(o => { o.campaigns.splice(i, 1); })}><Trash2 size={13} />Remover</Btn></div>
      <div className="fields" style={{ marginTop: 6 }}>
        <Field label="Nome"><input value={c.nome} onChange={e => upd(x => { x.nome = e.target.value; })} /></Field>
        <Field label="Objetivo"><input value={c.objetivo} onChange={e => upd(x => { x.objetivo = e.target.value; })} /></Field>
        <Field label="Conta"><input value={c.conta} readOnly /></Field>
        <Field label="Página"><select value={c.pageId} onChange={e => upd(x => { x.pageId = e.target.value; })}>{pages.map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}</select></Field>
        <Field label="Conjunto"><input value={c.conjunto} onChange={e => upd(x => { x.conjunto = e.target.value; })} /></Field>
        <Field label="Público"><input value={c.publico} onChange={e => upd(x => { x.publico = e.target.value; })} /></Field>
        <Field label="Evento"><input value={c.evento} onChange={e => upd(x => { x.evento = e.target.value; })} /></Field>
        <Field label="Identificador do produto"><input value={c.produtoRef} readOnly /></Field>
        <Field label="Orçamento diário proposto"><input inputMode="decimal" placeholder="pendente" defaultValue={c.orcamentoDiaCents != null ? (c.orcamentoDiaCents / 100).toFixed(2).replace('.', ',') : ''} onBlur={e => upd(x => { x.orcamentoDiaCents = parseBRL(e.target.value); })} /></Field>
        <Field label="Limite de perda aprovado" hint="Sem valor definido, o Hermes mostra “limite de perda pendente”."><input inputMode="decimal" placeholder="pendente" defaultValue={c.limitePerdaCents != null ? (c.limitePerdaCents / 100).toFixed(2).replace('.', ',') : ''} onBlur={e => upd(x => { x.limitePerdaCents = parseBRL(e.target.value); })} /></Field>
        <Field label="Atribuição"><select value={c.atribuicao} onChange={e => upd(x => { x.atribuicao = e.target.value; })}><option>7 dias após clique</option><option>1 dia após clique</option><option>7 dias após clique ou 1 dia após visualização</option></select></Field>
      </div>
      <label className="row small" style={{ marginTop: 6 }}><input type="checkbox" checked={c.pixelCompartilhado} onChange={e => upd(x => { x.pixelCompartilhado = e.target.checked; })} />Pixel compartilhado no nicho (produto identificado por mx_prod; compras do pixel não são somadas às do checkout)</label>
      <Field label="Criativos"><select multiple value={c.criativos} onChange={e => upd(x => { x.criativos = [...e.target.selectedOptions].map(o => o.value); })} style={{ minHeight: 90 }}>{items.map(it => <option key={it.id} value={it.id}>{dateBR(it.date).slice(0, 5)} — {it.script.gancho}</option>)}</select></Field>
      <Field label="URL rastreável"><input value={c.url} onChange={e => upd(x => { x.url = e.target.value; })} className={s.length ? 'inferred' : ''} /></Field>
      {s.length > 0 && <p className="small neg"><AlertTriangle size={13} /> Remova da URL: {s.join(', ')}. Crenças, condições de saúde e dados pessoais não podem ir em parâmetros.</p>}
    </div>; })}
    <Btn onClick={() => set(o => { const [c] = defaultCampaigns(o, true); o.campaigns.push({ ...c, nome: `${o.product.nome} | Nova campanha` }); })}><Plus size={14} />Adicionar campanha</Btn>
  </section>;
}

function StepReview({ op }: { op: Operation }) {
  const set = useOp(op);
  const { toast } = useApp();
  const items = useStore(s => s.content.filter(c => c.opId === op.id && !c.parentId && c.status !== 'cancelado'));
  const pend = pendencias(op);
  const block = pend.filter(p => p.bloqueia);
  const once = useOnce();
  const gastoProp = op.campaigns.reduce((a, c) => a + (c.orcamentoDiaCents ?? 0) * op.content.dias, 0);
  const genAll = () => once.run(() => {
    let r: any;
    update(d => { const o = d.ops.find(x => x.id === op.id)!; r = generateBatch(d, o); o.gerado = true; if (!o.campaigns.length) o.campaigns = defaultCampaigns(o, true); audit(d, { acao: 'Gerar todos os rascunhos', alvo: o.nome, motivo: 'Conferência', anterior: '—', proposto: `${r.criadas} roteiros, ${o.campaigns.length} campanhas`, efeito: 'Nenhuma publicação nem gasto' }); });
    toast(`Rascunhos gerados: ${r.criadas} roteiros novos, ${r.existentes} já existentes. Nada foi publicado nem gasto.`);
  });
  return <section className="panel">
    <div className="grid g3">
      <div className="card"><b>Itens gerados</b><dl className="dl small"><dt>Roteiros</dt><dd>{items.length} de {op.content.pageIds.length * op.content.dias * op.content.porDia}</dd><dt>Em revisão</dt><dd>{items.filter(i => i.status === 'em-revisao').length}</dd><dt>Aprovados</dt><dd>{items.filter(i => i.status === 'aprovado').length}</dd><dt>Falhas</dt><dd>{items.filter(i => i.status === 'falhou').length}</dd><dt>Seções do produto</dt><dd>{op.product.sections.length} ({op.product.sections.filter(s => s.locked).length} bloqueadas)</dd><dt>Campanhas</dt><dd>{op.campaigns.length} rascunho(s)</dd></dl></div>
      <div className="card"><b>Gastos propostos</b><p className="num" style={{ fontSize: 20, margin: '4px 0' }}><Money c={gastoProp} /></p><p className="small muted">Soma dos orçamentos diários × {op.content.dias} dias. Proposta: nada será gasto.</p>{op.campaigns.map(c => <div key={c.id} className="small">{c.nome}: {c.orcamentoDiaCents == null ? <span className="warn">orçamento pendente</span> : brlFmt(c.orcamentoDiaCents) + '/dia'} · limite {c.limitePerdaCents == null ? <span className="warn">pendente</span> : brlFmt(c.limitePerdaCents)}</div>)}</div>
      <div className="card"><b>Aprovações necessárias</b><ul className="small"><li>Conteúdo: {items.filter(i => i.status === 'em-revisao').length} peça(s)</li>{op.product.revisaoHumana.length > 0 && <li>Revisão humana do material especializado</li>}<li>Orçamento e limite de perda das campanhas</li><li>Publicação e veiculação dependem de conectores indisponíveis</li></ul></div>
    </div>
    {op.revisar.length > 0 && <div className="card" style={{ marginTop: 10 }}><b>Revisão obrigatória após duplicação</b>{op.revisar.map(r => <div key={r} className="row between small"><span><AlertTriangle size={13} className="warn" /> {r}</span><Btn sm onClick={() => set(o => { o.revisar = o.revisar.filter(x => x !== r); })}>Marcar revisado</Btn></div>)}</div>}
    <h3 style={{ fontSize: 15 }}>Pendências ({pend.length})</h3>
    {pend.length ? <ul>{pend.map((p, i) => <li key={i}><button className="btn ghost sm" onClick={() => set(o => { o.step = p.etapa; })}>{p.bloqueia ? <Badge tone="neg">Bloqueia</Badge> : <Badge tone="warn">Aviso</Badge>} {p.texto} → {STEPS[p.etapa]}</button></li>)}</ul> : <p className="pos">Sem pendências.</p>}
    <div className="row" style={{ marginTop: 10 }}>
      <Btn disabled={once.busy} onClick={genAll}><Wand2 size={16} />Gerar todos os rascunhos</Btn>
      <Btn onClick={() => toast('Rascunho salvo neste navegador.')}><Save size={16} />Salvar rascunho</Btn>
      {block.length ? <Btn kind="pri" onClick={() => set(o => { o.step = block[0].etapa; })}><AlertTriangle size={16} />Corrigir pendências ({block.length})</Btn>
        : <Btn kind="pri" disabled={op.status !== 'rascunho'} onClick={() => { update(d => { const o = d.ops.find(x => x.id === op.id)!; o.status = 'em-revisao'; audit(d, { acao: 'Enviar operação para revisão', alvo: o.nome, motivo: 'Conferência concluída', anterior: 'rascunho', proposto: 'em revisão', efeito: 'Local' }); }); toast('Operação enviada para revisão.'); }}><Send size={16} />Enviar para revisão</Btn>}
    </div>
    <p className="small muted">“Gerar todos os rascunhos” cria roteiros e campanhas em rascunho. Não publica nem gasta dinheiro.</p>
  </section>;
}
