// Criação de operação: interpretação do pedido, gerador local (modo demonstração) e regras de duplicação.
import { parseBRL, slug, uid, addDays } from './format';

export type Angle = { titulo: string; tese: string; gancho: string };
export type Section = { id: string; title: string; body: string; locked: boolean; versions: string[]; variant: number };
export type FAQ = { q: string; a: string };
export type CampaignDraft = {
  id: string; nome: string; objetivo: string; conta: string; pageId: string; conjunto: string; publico: string;
  criativos: string[]; url: string; evento: string; produtoRef: string; orcamentoDiaCents: number | null;
  limitePerdaCents: number | null; atribuicao: string; pixelCompartilhado: boolean; status: 'rascunho';
};
export type Operation = {
  id: string; nome: string; status: 'rascunho' | 'em-revisao' | 'aprovada'; createdAt: string; updatedAt: string;
  origem: 'texto' | 'manual' | 'duplicacao'; pedido: string; duplicadaDe?: string; step: number; inferidos: string[];
  lexicon: LexKey; productId: string; gerado: boolean; revisar: string[];
  strategy: {
    nicho: string; subcategoria: string; publico: string; problema: string; beneficio: string; identidade: string;
    tom: string; canais: string[]; responsavel: string; angulos: Angle[]; angulo: number; hipoteses: string[];
  };
  product: { nomes: string[]; nome: string; descricao: string; promessa: string; formato: string; sections: Section[]; revisaoHumana: string[] };
  funnel: {
    modo: 'anuncio-checkout' | 'conteudo-checkout'; paginaVendas: boolean; titulo: string; beneficios: string[]; textoOferta: string;
    faq: FAQ[]; cta: string; precoCents: number; taxaModo: 'taxa' | 'liquido'; taxaCents: number | null; liquidoCents: number | null;
    bump: { ativo: boolean; nome: string; precoCents: number }; upsell: { ativo: boolean; nome: string; precoCents: number };
    encaminhamento: { ativo: boolean; destino: '' | 'Spotform' | 'CRM' | 'Louvor Flow' | 'Agência'; nota: string };
    checkoutUrl: string;
  };
  content: { pageIds: string[]; dias: number; porDia: number; inicio: string; custoUnitCents: number | null };
  campaigns: CampaignDraft[];
};

// ---------- Léxicos locais (modelos do modo demonstração) ----------
export type LexKey = 'corrida' | 'musculacao' | 'futsal' | 'fe' | 'generico';
type Lex = {
  nicho: string; subcategoria: string; publico: string; problema: string; beneficio: string; identidade: string; tom: string;
  temas: string[]; formatos: string[]; secoes: string[]; especializado: string | null; formato: string;
  nomes: string[]; angulos: Angle[]; hipoteses: string[];
};
const LEX: Record<LexKey, Lex> = {
  corrida: {
    nicho: 'Esportes', subcategoria: 'Corrida — primeiros 5 km', publico: 'Iniciantes que querem completar os primeiros 5 km',
    problema: 'Começam a correr, sentem cansaço cedo e desistem antes de completar a distância', beneficio: 'Um plano semana a semana para completar 5 km sem pressão de tempo',
    identidade: 'Página de corrida para quem está começando, sem linguagem de atleta', tom: 'Encorajador, direto e prático',
    temas: ['caminhada + trote', 'ritmo de conversa', 'respiração na subida', 'tênis certo', 'aquecimento de 5 minutos', 'dor na canela', 'semana 1 do plano', 'medo de correr na rua', 'descanso entre treinos', 'primeira prova de 5 km', 'hidratação antes do treino', 'correr com pouco tempo', 'desistir na semana 2', 'alongamento depois'],
    formatos: ['Erro comum', 'Mito ou fato', 'Passo a passo', 'Antes do treino', 'Pergunta de seguidor'],
    secoes: ['Como usar este guia', 'Semanas 1 a 2: caminhar e trotar', 'Semanas 3 a 5: aumentar o tempo de trote', 'Semanas 6 a 8: completar 5 km', 'Checklist semanal', 'Quando parar e procurar um profissional'],
    especializado: 'Orientação de exercício físico: revisar com profissional de educação física antes de publicar.', formato: 'Guia em PDF + checklist imprimível',
    nomes: ['Do Zero aos Primeiros 5 km', 'Plano 5K Iniciante', 'Meus Primeiros 5 km'],
    angulos: [
      { titulo: 'Primeira conquista', tese: 'Completar 5 km, não correr rápido. O objetivo é terminar.', gancho: 'Você não precisa ser rápido para completar 5 km.' },
      { titulo: 'Método semana a semana', tese: 'Um plano com treinos descritos tira a dúvida do que fazer em cada dia.', gancho: 'Seu problema não é preparo, é não saber o treino de hoje.' },
      { titulo: 'Rotina possível', tese: 'Três treinos curtos por semana cabem em uma agenda cheia.', gancho: 'Três treinos de 30 minutos. É isso.' },
    ],
    hipoteses: ['Iniciantes compram um plano sem acompanhamento individual a R$ 29,90 — validar pela conversão do checkout.', 'O gancho "andar também conta" reduz a objeção de condicionamento — validar pela retenção dos 3 primeiros segundos.', 'Público aberto encontra compradores sem segmentação por interesse — validar o CPA nos primeiros 7 dias.'],
  },
  musculacao: {
    nicho: 'Esportes', subcategoria: 'Musculação — iniciantes', publico: 'Iniciantes que treinam em academia sem ficha clara', problema: 'Treinam sem progressão e não sabem o que fazer em cada dia', beneficio: 'Fichas de treino organizadas por semana com registro de cargas',
    identidade: 'Página de treino direto ao ponto', tom: 'Firme e objetivo',
    temas: ['progressão de carga', 'treino A/B', 'descanso entre séries', 'agachamento', 'registro de treino', 'aquecimento', 'treino em 40 minutos', 'falha muscular', 'constância', 'primeira semana na academia'],
    formatos: ['Erro comum', 'Mito ou fato', 'Passo a passo', 'Checklist', 'Pergunta de seguidor'],
    secoes: ['Como ler as fichas', 'Ficha A', 'Ficha B', 'Planilha de cargas', 'Checklist da semana'], especializado: 'Orientação de exercício físico: revisar com profissional de educação física antes de publicar.', formato: 'Planilha + guia',
    nomes: ['Iron — Fichas de Treino', 'Treino Organizado', 'Ficha Pronta'],
    angulos: [{ titulo: 'Sem improviso', tese: 'Ficha pronta para cada dia.', gancho: 'Chegou na academia e não sabe o que treinar?' }, { titulo: 'Progressão visível', tese: 'Registrar carga mostra evolução.', gancho: 'Se você não anota, não evolui.' }, { titulo: 'Treino curto', tese: '40 minutos bem usados.', gancho: 'Treino de 40 minutos que funciona.' }],
    hipoteses: ['Planilha de cargas aumenta percepção de valor — validar pela conversão.', 'Gancho de improviso gera mais cliques — validar CTR por criativo.', 'Público aberto sustenta CPA abaixo do ticket — validar em 7 dias.'],
  },
  futsal: {
    nicho: 'Esportes', subcategoria: 'Futsal — fundamentos', publico: 'Jogadores amadores e pais de atletas', problema: 'Não entendem posicionamento e regras de jogo', beneficio: 'Guia visual de posições, regras e jogadas',
    identidade: 'Página explicativa de futsal', tom: 'Didático e animado',
    temas: ['rodízio 3-1', 'goleiro linha', 'falta acumulada', 'saída de bola', 'marcação pressão', 'escanteio curto', 'pivô', 'regra do tiro livre', 'transição', 'posição ala'],
    formatos: ['Explicado em 30s', 'Erro comum', 'Lance analisado', 'Regra rápida', 'Pergunta de seguidor'],
    secoes: ['Posições', 'Sistemas táticos', 'Regras que mais confundem', 'Jogadas ensaiadas', 'Glossário'], especializado: null, formato: 'Guia ilustrado',
    nomes: ['Futsal Explicado', 'Manual do Futsal', 'Futsal sem Mistério'],
    angulos: [{ titulo: 'Entenda o jogo', tese: 'Regras e posições sem complicação.', gancho: 'Você sabe o que é falta acumulada?' }, { titulo: 'Jogue melhor', tese: 'Posicionamento muda o jogo amador.', gancho: 'O erro de posição que todo amador comete.' }, { titulo: 'Pais de atleta', tese: 'Acompanhar o filho entendendo o jogo.', gancho: 'Seu filho joga futsal e você não entende o rodízio?' }],
    hipoteses: ['Pais de atletas compram guias explicativos — validar por público.', 'Formato "explicado em 30s" retém mais — validar retenção.', 'Ticket de R$ 29,90 é aceito — validar conversão.'],
  },
  fe: {
    nicho: 'Conteúdo cristão', subcategoria: 'Devocional diário', publico: 'Pessoas que querem criar o hábito de leitura diária', problema: 'Começam planos de leitura e não mantêm constância', beneficio: 'Roteiro de leitura com reflexão curta por dia',
    identidade: 'Página de reflexões curtas', tom: 'Acolhedor e respeitoso',
    temas: ['leitura da manhã', 'oração curta', 'gratidão', 'constância', 'salmo do dia', 'família', 'esperança', 'perdão', 'descanso', 'propósito'],
    formatos: ['Reflexão de 1 minuto', 'Versículo comentado', 'Pergunta para hoje', 'Hábito diário', 'Pergunta de seguidor'],
    secoes: ['Como usar o devocional', 'Semana 1', 'Semana 2', 'Semana 3', 'Semana 4', 'Diário de oração'], especializado: 'Conteúdo de fé: revisar linguagem e referências antes de publicar.', formato: 'Devocional em PDF',
    nomes: ['30 Dias na Palavra', 'Devocional Diário', 'Um Minuto com Deus'],
    angulos: [{ titulo: 'Constância', tese: 'Um passo por dia.', gancho: 'Você começa planos de leitura e para na primeira semana?' }, { titulo: 'Manhã com propósito', tese: 'Cinco minutos antes do dia começar.', gancho: 'Cinco minutos que mudam sua manhã.' }, { titulo: 'Em família', tese: 'Leitura curta para fazer junto.', gancho: 'Um devocional para ler com quem você ama.' }],
    hipoteses: ['Oferta de devocional converte com público aberto — validar CPA.', 'Reflexão curta retém mais que versículo isolado — validar retenção.', 'Crenças não entram em URL ou parâmetros; segmentação somente por interesse amplo permitido.'],
  },
  generico: {
    nicho: 'A definir', subcategoria: 'A definir', publico: 'A definir', problema: 'A definir', beneficio: 'A definir', identidade: 'A definir', tom: 'Direto e prático',
    temas: ['primeiro passo', 'erro comum', 'ferramenta simples', 'rotina', 'checklist', 'mito', 'resultado realista', 'pergunta frequente', 'antes e depois do método', 'dúvida de iniciante'],
    formatos: ['Erro comum', 'Mito ou fato', 'Passo a passo', 'Checklist', 'Pergunta de seguidor'],
    secoes: ['Introdução', 'Passo 1', 'Passo 2', 'Passo 3', 'Checklist'], especializado: null, formato: 'Guia em PDF',
    nomes: ['Guia Prático', 'Método em 7 Passos', 'Checklist Essencial'],
    angulos: [{ titulo: 'Atalho', tese: 'O caminho mais curto para o primeiro resultado.', gancho: 'O primeiro passo que quase todo mundo pula.' }, { titulo: 'Método', tese: 'Estrutura passo a passo.', gancho: 'Faça nesta ordem.' }, { titulo: 'Erro evitado', tese: 'Evitar o erro mais caro.', gancho: 'O erro que te faz desistir.' }],
    hipoteses: ['Problema descrito é relevante para o público — validar com comentários e conversão.', 'Preço de entrada é aceito — validar conversão.', 'Gancho principal retém — validar retenção 3s.'],
  },
};
export const lexicon = (k: LexKey) => LEX[k];

const NUM: Record<string, number> = { um: 1, uma: 1, dois: 2, duas: 2, 'três': 3, tres: 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9, dez: 10, catorze: 14, quatorze: 14, quinze: 15, trinta: 30 };
const toNum = (s: string) => (/^\d+$/.test(s) ? Number(s) : NUM[s.toLowerCase()] ?? null);

export type Parsed = {
  lex: LexKey; precoCents: number | null; porDia: number | null; dias: number | null; checkoutDireto: boolean;
  publicoAberto: boolean; publico: string | null; inferidos: string[];
};
export function parseRequest(text: string): Parsed {
  const t = text.toLowerCase();
  const lex: LexKey = /corrid|5 ?km|\bcorrer\b/.test(t) ? 'corrida' : /muscula|academia|\biron\b|treino de força/.test(t) ? 'musculacao'
    : /futsal|futebol/.test(t) ? 'futsal' : /crist|devocional|\bfé\b|oração|biblia|bíblia/.test(t) ? 'fe' : 'generico';
  const preco = text.match(/R\$\s*([\d.]+,\d{2}|\d+(?:[.,]\d{1,2})?)/i);
  const pd = t.match(/(\d+|um|uma|dois|duas|três|tres|quatro|cinco)\s+v[íi]deos?\s+por\s+dia/);
  const dd = t.match(/(?:durante|por)\s+(\d+|\w+)\s+dias/);
  const pub = text.match(/\bpara\s+(.+?)(?:\.|,\s*produto|$)/i);
  const inferidos: string[] = ['nicho', 'subcategoria', 'problema', 'beneficio', 'identidade', 'tom'];
  if (pub) inferidos.push('publico');
  return {
    lex, precoCents: preco ? parseBRL(preco[1]) : null, porDia: pd ? toNum(pd[1]) : null, dias: dd ? toNum(dd[1]) : null,
    checkoutDireto: /checkout direto|direto (ao|no|para o) checkout/.test(t), publicoAberto: /p[úu]blico aberto|abert[oa]s?\b/.test(t),
    publico: pub ? pub[1].trim().replace(/^iniciantes/, 'Iniciantes') : null, inferidos,
  };
}

function mkSections(lex: Lex, nome: string): Section[] {
  return lex.secoes.map((title, i) => {
    const body = sectionBody(lex, title, nome, 0, i);
    return { id: uid('sec'), title, body, locked: false, versions: [body], variant: 0 };
  });
}
export function sectionBody(lex: Lex, title: string, nome: string, variant: number, i = 0): string {
  const v = [
    `${title}. Objetivo da seção: ${lex.beneficio.toLowerCase()}. Inclui instruções em linguagem simples, um exemplo prático e um espaço para anotar o progresso.`,
    `${title} — versão alternativa. Comece pelo essencial: o que fazer, quanto tempo leva e como saber que está pronto para avançar. Evita promessas de resultado individual.`,
    `${title}: lista objetiva com 5 itens, cada um com uma ação verificável. Fecha com uma pergunta de autoavaliação para o leitor marcar no checklist de "${nome}".`,
  ];
  return v[(variant + i) % v.length];
}

export function newOperation(opts: { text?: string; pageIds: string[]; inicio: string; responsavel: string; productId?: string }): Operation {
  const p = parseRequest(opts.text ?? '');
  const lex = LEX[p.lex];
  const nome = lex.nomes[0];
  const preco = p.precoCents ?? 2990;
  const inferidos = [...p.inferidos];
  if (p.precoCents == null) inferidos.push('preco');
  if (p.porDia == null) inferidos.push('porDia');
  if (p.dias == null) inferidos.push('dias');
  const id = uid('op');
  const productId = opts.productId ?? uid('prd');
  const op: Operation = {
    id, nome: `${lex.subcategoria.split(' — ')[0]} · ${nome}`, status: 'rascunho', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    origem: opts.text ? 'texto' : 'manual', pedido: opts.text ?? '', step: 0, inferidos, lexicon: p.lex, productId, gerado: false, revisar: [],
    strategy: {
      nicho: lex.nicho, subcategoria: lex.subcategoria, publico: p.publico ?? lex.publico, problema: lex.problema, beneficio: lex.beneficio,
      identidade: lex.identidade, tom: lex.tom, canais: ['Instagram Reels', 'TikTok'], responsavel: opts.responsavel,
      angulos: lex.angulos, angulo: 0, hipoteses: lex.hipoteses,
    },
    product: {
      nomes: lex.nomes, nome, descricao: `${lex.formato} para ${(p.publico ?? lex.publico).toLowerCase()}. ${lex.beneficio}.`,
      promessa: `${lex.secoes.length} seções com instruções descritas e checklist — conteúdo verificável no próprio material, sem garantia de resultado individual.`,
      formato: lex.formato, sections: mkSections(lex, nome), revisaoHumana: lex.especializado ? [lex.especializado] : [],
    },
    funnel: {
      modo: p.checkoutDireto || !opts.text ? 'anuncio-checkout' : 'conteudo-checkout', paginaVendas: false,
      titulo: lex.angulos[0].gancho, beneficios: [lex.beneficio, 'Acesso imediato após a compra', 'Material para consultar no celular'],
      textoOferta: `${nome}: ${lex.beneficio.toLowerCase()}. Pagamento único.`, faq: [
        { q: 'Como recebo o material?', a: 'O acesso chega no e-mail informado no checkout logo após a aprovação do pagamento.' },
        { q: 'Serve para quem nunca começou?', a: `Sim. O material foi escrito para ${(p.publico ?? lex.publico).toLowerCase()}.` },
        { q: 'Tem acompanhamento individual?', a: 'Não. É um material para uso individual, sem atendimento personalizado.' },
      ], cta: 'Quero o guia', precoCents: preco, taxaModo: 'taxa', taxaCents: null, liquidoCents: null,
      bump: { ativo: false, nome: 'Checklist extra imprimível', precoCents: 990 }, upsell: { ativo: false, nome: 'Pacote de 8 semanas avançado', precoCents: 4790 },
      encaminhamento: { ativo: false, destino: '', nota: '' }, checkoutUrl: '',
    },
    content: { pageIds: opts.pageIds, dias: p.dias ?? 7, porDia: p.porDia ?? 2, inicio: opts.inicio, custoUnitCents: null },
    campaigns: [],
  };
  op.campaigns = defaultCampaigns(op, p.publicoAberto || !opts.text);
  return op;
}

export function defaultCampaigns(op: Operation, aberto: boolean): CampaignDraft[] {
  const code = 'op-' + op.id.slice(-5);
  return op.content.pageIds.slice(0, 2).map((pageId, i) => ({
    id: uid('cmp'), nome: `${op.product.nome} | ${aberto ? 'Público aberto' : 'Interesses'} ${String.fromCharCode(65 + i)}`,
    objetivo: 'Vendas (compra no checkout)', conta: 'Conta de anúncios Matra Digital (não conectada)', pageId,
    conjunto: `${aberto ? 'Aberto' : 'Interesses'} BR 18-55`, publico: aberto ? 'Aberto — Brasil, 18 a 55 anos, sem interesses' : 'Interesses amplos do nicho',
    criativos: [], url: '', evento: 'Purchase', produtoRef: op.productId, orcamentoDiaCents: null, limitePerdaCents: null,
    atribuicao: '7 dias após clique', pixelCompartilhado: true, status: 'rascunho' as const,
  })).map(c => ({ ...c, url: trackedLink(op.funnel.checkoutUrl || 'https://checkout.exemplo/[associar]', { source: 'meta', medium: 'pago', campaign: code, content: c.id.slice(-6), product: op.productId }) }));
}

/** Link rastreável: só identificadores neutros; nada de crença, saúde ou dado pessoal. */
export function trackedLink(base: string, p: { source: string; medium: string; campaign: string; content?: string; product: string }) {
  const q = new URLSearchParams({ utm_source: p.source, utm_medium: p.medium, utm_campaign: p.campaign, ...(p.content ? { utm_content: p.content } : {}), mx_prod: p.product });
  return `${base}${base.includes('?') ? '&' : '?'}${q.toString()}`;
}
const SENSITIVE = ['saude', 'saúde', 'doenca', 'doença', 'diabet', 'ansiedade', 'depress', 'gravid', 'cancer', 'câncer', 'crist', 'evangel', 'catolic', 'católic', 'religi', 'igreja', 'fe-', 'biblia', 'bíblia', 'oracao', 'oração', 'cpf', 'email', 'e-mail', 'telefone', 'whatsapp', 'nome=', 'peso', 'lesao', 'lesão'];
export function sensitiveInUrl(url: string): string[] {
  let q = '';
  try { const u = new URL(url.replace('[associar]', 'associar')); q = decodeURIComponent(u.search + u.pathname).toLowerCase(); } catch { q = url.toLowerCase(); }
  return SENSITIVE.filter(s => q.includes(s));
}

// ---------- Conteúdo ----------
export type ScriptDraft = { titulo: string; gancho: string; cenas: { visual: string; fala: string }[]; legenda: string; capa: string; producao: string; cta: string };
export function makeScript(lexKey: LexKey, produto: string, precoCents: number, idx: number, variant = 0): ScriptDraft {
  const lex = LEX[lexKey];
  const tema = lex.temas[idx % lex.temas.length];
  const formato = lex.formatos[(Math.floor(idx / lex.temas.length) + idx + variant) % lex.formatos.length];
  const preco = (precoCents / 100).toFixed(2).replace('.', ',');
  const ganchos = [`${formato}: ${tema}`, `Ninguém te explicou isso sobre ${tema}`, `Teste isso hoje: ${tema}`];
  return {
    titulo: `${formato} — ${tema}`,
    gancho: ganchos[variant % ganchos.length].replace(/^./, c => c.toUpperCase()),
    cenas: [
      { visual: 'Plano fechado, texto grande na tela com o gancho', fala: ganchos[variant % ganchos.length] + '.' },
      { visual: 'Demonstração em plano médio', fala: `O ponto principal sobre ${tema}, em uma frase simples.` },
      { visual: 'Lista na tela com 3 itens', fala: 'Três passos para aplicar no próximo dia.' },
      { visual: 'Mostra a capa do material no celular', fala: `Isso está no ${produto}, com o passo a passo completo.` },
    ],
    legenda: `${tema.replace(/^./, c => c.toUpperCase())}: salve para lembrar. O guia completo está no link da bio.`,
    capa: `Texto curto: "${tema.toUpperCase()}" sobre fundo escuro, rosto ou objeto em destaque`,
    producao: `Vertical 9:16, 25 a 35 s, legenda queimada, ${variant ? 'take alternativo com cortes a cada 2 s' : 'cortes a cada 3 s'}. Muse: produzir prévia; publicação depende de revisão.`,
    cta: `Guia completo por R$ ${preco} — link na bio`,
  };
}

export type Slot = { key: string; pageId: string; date: string; n: number };
/** Vagas determinísticas: a mesma combinação página+data+número sempre gera a mesma chave (idempotência). */
export function slots(pageIds: string[], inicio: string, dias: number, porDia: number): Slot[] {
  const out: Slot[] = [];
  for (const pageId of pageIds) for (let d = 0; d < dias; d++) for (let n = 1; n <= porDia; n++) {
    const date = addDays(inicio, d);
    out.push({ key: `${pageId}|${date}|${n}`, pageId, date, n });
  }
  return out;
}

/** Duplicação: preserva modelos e regras, cria novos IDs, zera histórico e exige revisão de destino, rastreamento e orçamento. */
export function duplicateOperation(src: Operation, alvo: { lex?: LexKey; subcategoria: string; pageIds: string[]; inicio: string }): Operation {
  const id = uid('op');
  const productId = uid('prd');
  const clone: Operation = JSON.parse(JSON.stringify(src));
  clone.id = id; clone.productId = productId; clone.origem = 'duplicacao'; clone.duplicadaDe = src.id; clone.status = 'rascunho';
  clone.createdAt = clone.updatedAt = new Date().toISOString(); clone.step = 0; clone.gerado = false;
  clone.strategy.subcategoria = alvo.subcategoria; clone.nome = `${alvo.subcategoria} · ${src.product.nome} (cópia)`;
  if (alvo.lex) clone.lexicon = alvo.lex;
  clone.product.sections = clone.product.sections.map(s => ({ ...s, id: uid('sec'), locked: false }));
  clone.funnel.checkoutUrl = '';
  clone.content = { ...clone.content, pageIds: alvo.pageIds, inicio: alvo.inicio };
  clone.campaigns = clone.campaigns.map(c => ({ ...c, id: uid('cmp'), pageId: alvo.pageIds[0] ?? '', produtoRef: productId, orcamentoDiaCents: null, limitePerdaCents: null, criativos: [], url: '' }));
  clone.campaigns = clone.campaigns.map(c => ({ ...c, url: trackedLink('https://checkout.exemplo/[associar]', { source: 'meta', medium: 'pago', campaign: 'op-' + id.slice(-5), content: c.id.slice(-6), product: productId }) }));
  clone.revisar = ['Destino do checkout', 'Rastreamento (pixel, evento e parâmetros)', 'Orçamento e limite de perda', 'Páginas de destino'];
  return clone;
}

export type Pendencia = { etapa: number; texto: string; bloqueia: boolean };
export function pendencias(op: Operation): Pendencia[] {
  const out: Pendencia[] = [];
  if (op.strategy.publico === 'A definir' || op.strategy.nicho === 'A definir') out.push({ etapa: 0, texto: 'Definir nicho e público', bloqueia: true });
  if (op.product.revisaoHumana.length) out.push({ etapa: 1, texto: 'Revisão humana do conteúdo especializado', bloqueia: false });
  if (!op.funnel.checkoutUrl) out.push({ etapa: 2, texto: 'Associar URL do checkout externo', bloqueia: true });
  if (op.funnel.taxaModo === 'taxa' ? op.funnel.taxaCents == null : op.funnel.liquidoCents == null) out.push({ etapa: 2, texto: 'Informar taxa ou valor líquido do checkout', bloqueia: false });
  if (!op.content.pageIds.length) out.push({ etapa: 3, texto: 'Selecionar ao menos uma página', bloqueia: true });
  for (const c of op.campaigns) {
    if (c.orcamentoDiaCents == null) out.push({ etapa: 4, texto: `${c.nome}: orçamento proposto pendente`, bloqueia: true });
    if (c.limitePerdaCents == null) out.push({ etapa: 4, texto: `${c.nome}: limite de perda pendente`, bloqueia: true });
    const s = sensitiveInUrl(c.url);
    if (s.length) out.push({ etapa: 4, texto: `${c.nome}: termo sensível na URL (${s.join(', ')})`, bloqueia: true });
  }
  for (const r of op.revisar) out.push({ etapa: 5, texto: `Revisar após duplicação: ${r}`, bloqueia: true });
  return out;
}

export const opSlug = (op: Operation) => slug(op.product.nome);
