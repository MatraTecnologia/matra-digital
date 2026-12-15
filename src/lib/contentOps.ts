import type { State, ContentItem } from '../store';
import { addDays, todaySP } from './format';

const ATIVOS = (c: ContentItem) => c.status !== 'cancelado' && c.status !== 'falhou' && !c.parentId && c.canal !== 'Anúncio';
/** Vagas faltantes por página ativa (meta diária de vídeos), para hoje e amanhã. */
export function contentGaps(s: State, today = todaySP()) {
  const days = [today, addDays(today, 1)];
  return s.pages.filter(p => p.status === 'ativa').flatMap(p => days.map(d => {
    const items = s.content.filter(c => c.pageId === p.id && c.date === d && ATIVOS(c));
    const prontos = items.filter(c => c.status === 'aprovado' || c.status === 'agendado' || c.status === 'publicado').length;
    return { pageId: p.id, page: p.nome, date: d, quando: d === today ? 'hoje' : 'amanhã', previstos: items.length, prontos, faltam: Math.max(0, s.goals.videosDia - items.length), semAprovar: Math.max(0, items.length - prontos) };
  }));
}
export function missingByPage(s: State, from: string, dias: number) {
  return s.pages.filter(p => p.status === 'ativa').map(p => {
    let falta = 0;
    for (let i = 0; i < dias; i++) { const d = addDays(from, i); falta += Math.max(0, s.goals.videosDia - s.content.filter(c => c.pageId === p.id && c.date === d && ATIVOS(c)).length); }
    return { pageId: p.id, page: p.nome, falta };
  });
}
