# Matra Digital — sistema operacional de produtos digitais

React 18 + TypeScript + Vite no frontend; uma Vercel Function (`api/index.js`, gerada de `server/`) com Postgres (Neon).

```bash
npm ci
npm test                         # 21 testes: régua do Hermes, fluxos e backend com Postgres em memória
npx vite-node scripts/local-server.ts   # app + API locais em http://localhost:4173 (banco em memória)
npm run build                    # tsc + vite build + bundle da API (api/index.js)
```

Deploy: cada push na branch principal publica na Vercel (projeto `matra-digital`, Team Matra Tecnologia). Variáveis em `.env.example`.

## Integrações
- **Kiwify**: API pública (`public-api.kiwify.com/v1`, OAuth client_credentials, header `x-kiwify-account-id`) para importar vendas; webhook `POST /api/webhooks/kiwify` validado por HMAC-SHA1 do corpo com o token do webhook (parâmetro `signature`). O webhook só dispara a atualização; a venda é relida na API. Registre o webhook pelo botão em Configurações → Integrações.
- **Gerenciador de Anúncios (Meta)**: Marketing API (insights por anúncio/dia, campanhas, conjuntos e anúncios). Atribuição pelas UTMs que chegam ao checkout: configure nos anúncios `utm_source=FB&utm_medium=pago&utm_campaign={{campaign.id}}&utm_term={{adset.id}}&utm_content={{ad.id}}`.
- **Hermes Agent**: servidor MCP em `POST /api/mcp` (Bearer). Em `~/.hermes/config.yaml`:
  ```yaml
  mcp_servers:
    matra_digital:
      url: "https://<domínio>/api/mcp"
      headers:
        Authorization: "Bearer ${MATRA_DIGITAL_MCP_TOKEN}"
  ```
  O Hermes lê dados, registra recomendações e propõe ações; nada é alterado na conta sem aprovação de Administração no painel e `META_WRITE_ENABLED=true`.
- **Sincronização**: webhook em tempo real (Kiwify), cron diário às 06:00 (Kiwify 3 dias + Meta 3 dias), botão "Sincronizar agora" e ferramenta `sincronizar` do Hermes.

## Estrutura
- `src/lib/hermes.ts` — régua v1.0: métricas em centavos, faixas por multiplicação cruzada (sem arredondar), compensação, pedidos únicos por ID, atribuição de no máximo uma campanha, agregação por janela.
- `src/lib/finance.ts` — DRE sem dedução dupla, rateio, participação (bloqueios e "A definir"), metas por página, cenário de R$ 100 mil.
- `src/lib/operation.ts` — interpretação do pedido, gerador local (modo demonstração), vagas idempotentes, duplicação, links rastreáveis e verificação de termos sensíveis.
- `src/data/informed.ts` — totais informados (Run, Iron, histórico). `src/data/simulation.ts` — base fictícia isolada.
- `src/services/connectors.ts` — camada substituível: texto, vídeo, Hermes, mídia, publicação, checkout. Toda ação externa passa por `requestExternal` (idempotente, auditada, sem efeito real).
- `src/store.ts` — estado local persistido em `localStorage` (chave `matra-digital:v1`).
- `src/tests/suite.ts` — suíte compartilhada entre Vitest e a tela Configurações → Testes de aceitação.

## Ainda sem conector
Produção de vídeo (Muse) e publicação orgânica continuam em modo demonstração.

## Ao vivo (estilo Live View)

Tela `#ao-vivo`: globo com visitantes dos últimos 30 min (Google Analytics 4, Data API em tempo real), pedidos de hoje da Kiwify (webhook) e gasto de mídia de hoje da Meta (última sincronização). Atualiza a cada 30 s; o servidor guarda o tempo real por 25 s e as sessões do dia por 5 min para economizar cota.

1. Google Cloud: ative a Google Analytics Data API e crie uma conta de serviço com chave JSON.
2. GA4 › Administrador › Gerenciamento de acesso da propriedade: adicione o e-mail da conta de serviço como Leitor.
3. Vercel: `GA4_PROPERTY_IDS` e `GA4_SERVICE_ACCOUNT_JSON` (sensível). Publique de novo.
4. Funil: envie `begin_checkout` e `purchase` da página de vendas.

Localização: cidade estimada pelo IP no GA4 e cidade/UF informadas no checkout da Kiwify, geocodificadas localmente (GeoNames, CC BY 4.0, `server/geo/cities.json`, gerado por `scripts/build-geo.cjs`). Nome, e-mail, documento e endereço do comprador não são lidos. O Hermes ganhou a ferramenta `ao_vivo`.

## Instagram automático (Conteúdo › Instagram automático)

1. **Contas:** o painel lista as contas de Instagram ligadas às páginas que o token da Meta alcança. O token precisa de `instagram_basic` e `instagram_content_publish` e a página precisa estar atribuída ao usuário do sistema.
2. **Pautas:** banco inicial em `server/pautas/banco.json` (formato "4 treinos": 13 falas, uma por cena). Novas pautas entram pelo painel (`POST /api/instagram/pauta`) ou pelo Hermes/Muse (ferramenta MCP `instagram_nova_pauta`).
3. **Fila:** cada conta com postagem automática ligada ganha posts nos horários dela (fuso de Brasília) para as próximas 48 h.
4. **Vídeo:** o workflow `.github/workflows/reels.yml` roda a cada 30 min. Pega o post (`automation/claim`, que já traz a narração do ElevenLabs com o tempo de cada letra), renderiza com `render/run.py` (cenas sincronizadas com a fala), envia ao Vercel Blob com token de cliente de 20 min e devolve (`automation/done`).
5. **Publicação:** `automation/tick` publica como Reel o que venceu (container → processamento → `media_publish`) e tenta de novo até 3 vezes. O cron diário da Vercel também chama o tick.
6. **Segurança:** o GitHub não guarda segredo. O painel confere o token OIDC do Actions (repositório `MatraTecnologia/matra-digital`, branch `main`).
7. **Muse ou Hermes:** conector personalizado em `https://matra-digital.vercel.app/api/mcp` com o header `Authorization: Bearer <HERMES_MCP_TOKEN>`. As ferramentas são `instagram_contas`, `instagram_fila`, `instagram_nova_pauta` e `instagram_pausar`.
