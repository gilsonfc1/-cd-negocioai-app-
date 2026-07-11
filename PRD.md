# PRD — MVP Técnico NegócioAI

> Nota: as seções 1 a 3 (e o início da 4) foram recuperadas quase
> literalmente da conversa original de 11/07/2026. As seções marcadas com
> "(reconstrução)" foram completadas por mim agora, com base na ordem de
> construção descrita no CLAUDE.md — não têm garantia de serem idênticas
> ao texto original, recomendo revisar antes de usar como especificação
> fechada.

## Usuário-alvo
MEI ou autônomo brasileiro que hoje controla o negócio em caderno, planilha
ou WhatsApp. Baixa familiaridade com termos de gestão/contabilidade. Usa
celular como ferramenta principal, conexão de internet nem sempre estável.

## Funcionalidades do MVP (escopo fechado — não adicionar nada fora desta lista sem revisão)

### 1. Autenticação
- Cadastro com e-mail/senha ou magic link.
- Login/logout.
- Recuperação de senha.

### 2. Lançamentos (receita/gasto)
- Criar lançamento: tipo (receita/gasto), valor, descrição, categoria, data, cliente vinculado (opcional, só para receita).
- Categoria sugerida automaticamente a partir da descrição (ver `CATEGORY_RULES` no protótipo de referência como fallback caso a chamada de IA falhe ou esteja indisponível).
- Editar e excluir lançamento.
- Listar lançamentos do mês corrente, mais recentes primeiro.

### 3. Dashboard
- Saldo do mês (receita − gasto).
- Total de entradas e saídas do mês, com visualização simples (barra ou similar).
- Lista dos últimos lançamentos com atalho para editar/excluir.
- Atalho grande e visível para "novo lançamento" (ação mais frequente do app).

### 4. Clientes
- Cadastrar cliente: nome, telefone (opcional), observação (opcional).
- Listar clientes cadastrados.
- Vincular lançamento de receita a um cliente existente.
- Ver histórico de receitas por cliente (opcional para o piloto, não bloqueante).

### 5. Categorização automática (reconstrução)
- Ao criar um lançamento, enviar apenas a descrição do texto (nunca o histórico completo do usuário) para a API de IA e receber uma sugestão de categoria.
- Usuário pode aceitar ou trocar a categoria sugerida com um toque.
- Se a chamada à API falhar ou estiver indisponível, aplicar as `CATEGORY_RULES` locais (regras simples por palavra-chave) como fallback — o app não pode travar por causa disso.

### 6. Estimador de MEI/DAS (reconstrução)
- Tela simples mostrando uma estimativa de DAS e proximidade do teto anual do MEI, com base nos lançamentos de receita do usuário.
- Valores de alíquota/teto devem ser **editáveis pelo usuário**, nunca fixos no código (regra não-negociável nº2 do CLAUDE.md).
- Aviso obrigatório e visível: "Valor estimativo — confirme sempre no Portal do Simples Nacional / Receita Federal antes de pagar."

### 7. Tela de plano/paywall (reconstrução)
- Apresentar um plano pago (preço e benefícios), mas **sem cobrança real** nesta fase — é só UI para medir intenção de upgrade.
- Botão de "assinar" registra o clique/intenção (evento de analytics), não processa pagamento.

## Fora de escopo nesta fase
- Conexão bancária real (Open Finance/Pix automático).
- Cobrança de assinatura real.
- App nativo (iOS/Android) — o MVP é PWA web mobile-first.

## Critério de sucesso do piloto (reconstrução)
- 20–50 usuários convidados conseguem completar cadastro + primeiro lançamento sem suporte manual.
- Medir retenção em 7 dias e taxa de clique na tela de plano/paywall como sinal de intenção de pagamento.
