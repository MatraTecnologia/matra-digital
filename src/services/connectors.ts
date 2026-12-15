// Camada de serviços substituível. Nenhum contrato externo foi verificado: tudo roda em simulação ou está indisponível.
import type { State, ConnectorId } from '../store';
import { audit } from '../store';

export type ConnStatus = 'real' | 'simulacao' | 'indisponivel';
export type Connector = { id: ConnectorId; nome: string; status: ConnStatus; faz: string; falta: string };
export const CONNECTORS: Connector[] = [
  { id: 'texto', nome: 'Geração de texto (Claude)', status: 'simulacao', faz: 'Roteiros, ofertas e copys gerados por modelos locais a partir dos campos informados.', falta: 'Endpoint de geração no servidor com chave secreta; contrato ainda não definido.' },
  { id: 'video', nome: 'Produção de vídeo (Muse)', status: 'indisponivel', faz: 'Mostra roteiro visual e status de prévia.', falta: 'Renderizador e contrato de pedido/retorno do Muse.' },
  { id: 'hermes', nome: 'Hermes (análise e alertas)', status: 'simulacao', faz: 'Régua v1.0 executada no navegador sobre a base escolhida.', falta: 'API do agente Hermes na VPS e autorização por conta/ação.' },
  { id: 'midia', nome: 'Mídia paga (Meta Ads)', status: 'indisponivel', faz: 'Registra propostas de pausa, verba e publicação de campanha, sem efeito.', falta: 'Conta conectada, permissões e serviço de execução com validação de autorização.' },
  { id: 'publicacao', nome: 'Publicação orgânica (Instagram/TikTok)', status: 'indisponivel', faz: 'Agendamento apenas local.', falta: 'Conector de publicação e contas autorizadas.' },
  { id: 'checkout', nome: 'Checkout (pedidos e webhooks)', status: 'simulacao', faz: 'Pedidos fictícios da base Simulação; totais informados à parte.', falta: 'Webhook do checkout escolhido, com ID do pedido, status, líquido e origem.' },
];
export const connector = (id: ConnectorId) => CONNECTORS.find(c => c.id === id)!;
export const STATUS_LABEL: Record<ConnStatus, string> = { real: 'Conexão real', simulacao: 'Simulação', indisponivel: 'Indisponível' };

export type ExternalRequest = { key: string; conector: ConnectorId; acao: string; alvo: string; motivo: string; anterior: string; proposto: string };
export type ExternalResult = { ok: false; duplicado: boolean; mensagem: string };
/**
 * Toda ação com efeito externo passa por aqui. A permissão efetiva seria validada pelo serviço responsável;
 * sem integração ou autorização, o pedido vira registro de proposta (rascunho/simulação). Idempotente por chave.
 */
export function requestExternal(d: State, r: ExternalRequest): ExternalResult {
  if (d.external[r.key]) return { ok: false, duplicado: true, mensagem: 'Pedido já registrado: reenvio bloqueado, nada foi repetido.' };
  const c = connector(r.conector);
  const efeito = c.status === 'real' ? 'Aguardando validação do serviço' : `Nenhum efeito real — ${STATUS_LABEL[c.status].toLowerCase()}`;
  d.external[r.key] = { ts: new Date().toISOString(), resultado: efeito };
  audit(d, { acao: r.acao, alvo: r.alvo, motivo: r.motivo, anterior: r.anterior, proposto: r.proposto, efeito });
  return { ok: false, duplicado: false, mensagem: `${r.acao}: registrado como proposta. ${efeito}. ${c.falta}` };
}
