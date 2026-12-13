# 04 — Backend e integrações

## Estado atual

O projeto é apenas um protótipo frontend estático. Não existe backend, API, banco de dados, formulário, autenticação ou integração em tempo real. As ações de agendamento abrem o WhatsApp comercial configurado com uma mensagem personalizada; nenhum horário é reservado pelo site.

A seção do Instagram é uma galeria editorial local com fotos distintas das outras seções e um link externo ao perfil `@espaco.hime`. Não busca nem replica publicações automaticamente. A grade já está preparada para receber fotos originais enviadas futuramente: substitua ou acrescente arquivos locais e atualize seus textos alternativos, sem repetir imagens usadas em outras partes do site. Feed ao vivo foi deixado fora do escopo atual.

## Configuração pendente

- Validar com a profissional os textos, política de resposta/agendamento e horário exibido.
- Definir se será usado fornecedor externo de agenda ou serviço próprio; não escolher armazenamento ou arquitetura antes de estabelecer requisitos.
- Quando novas fotos forem recebidas, revisar a composição, os recortes mobile e a ausência de imagens repetidas antes de atualizar a galeria local.

## Diretrizes para implementação futura

- Não guardar tokens, segredos ou dados pessoais no código do navegador, HTML público ou repositório. Use configuração segura no servidor/host e rotacione credenciais expostas.
- Integrações externas devem respeitar termos, permissões e consentimento. Não automatize scraping de perfil ou posts.
- Valide e normalize todos os dados no servidor; validação client-side serve apenas para experiência.
- Para agenda: proteja contra dupla reserva com validação concorrente, use fuso horário explícito e diferencie solicitação, confirmação, cancelamento e falha.
- Minimize os dados coletados. Defina finalidade, retenção, acesso e exclusão de acordo com a LGPD antes de armazenar dados de cliente.
- Exiba estados de carregamento, sucesso confirmado e erro real. Não transforme falha externa em confirmação.
- Registre eventos operacionais sem expor conteúdo pessoal, credenciais ou dados sensíveis nos logs.
- Defina timeouts, política de retry idempotente, limites de uso e tratamento de indisponibilidade para dependências externas.
- Documente contrato de API, configuração, migrações e procedimento de operação antes da implantação.

## Decisão de produto

Um botão que inicia conversa no WhatsApp é suficiente para validar interesse no protótipo. Agenda online e feed social são escopos diferentes, com custos, políticas e dados adicionais; só implementar após aprovação explícita e requisitos confirmados.
