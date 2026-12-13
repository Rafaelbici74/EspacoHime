# 05 — Qualidade, validação e revisão

## Fluxo para cada alteração

1. Leia README e documentos do módulo afetado.
2. Faça uma alteração pequena e coesa; não misture refatorações não relacionadas.
3. Verifique o diff e proteja alterações preexistentes.
4. Execute a validação mais curta que cobre o comportamento modificado.
5. Teste o fluxo completo em viewport móvel e desktop, incluindo estados de erro aplicáveis.
6. Revise acessibilidade, segurança, textos, caminhos de imagens e links externos.
7. Registre no resumo o que foi alterado e o que não pôde ser validado.

## Validação do protótipo estático

- Abrir `index.html` diretamente ou servir a raiz por HTTP.
- Conferir erros de console, navegação móvel, âncoras e todos os caminhos de imagem.
- Confirmar que os links WhatsApp contêm serviço e texto corretos e que apontam para `wa.me`.
- Testar os links externos; validar `target="_blank"` com `rel="noopener noreferrer"`.
- Reduzir viewport a 320 px e ampliar o texto; não pode haver perda de conteúdo/ações ou overflow horizontal.
- Validar teclado, foco visível, menu/tecla Escape (com o menu móvel aberto), link de pular conteúdo e `prefers-reduced-motion`.
- Conferir contraste e texto alternativo.

Não há suíte automatizada ou processo de build no protótipo. Ao adicionar infraestrutura de testes, atualize o README com os comandos reproduzíveis e inclua testes focados nos comportamentos novos.

## Revisão de conteúdo e funcionamento

- Compare serviço, preço, manutenção, horário, almoço e redes sociais com o documento de dados operacionais.
- Confirme com a profissional qualquer mudança antes de publicar; não trate "a partir de" como preço fechado.
- Não anuncie disponibilidade ou agendamento confirmado sem integração que comprove a reserva.
- Verifique que a prévia do Instagram não pareça um feed dinâmico.

## Checklist de revisão

- [ ] Escopo e critérios de aceite atendidos sem alterações não relacionadas.
- [ ] Layout funciona nos tamanhos móvel e desktop e não há regressões visuais.
- [ ] Navegação, links e controles têm nome e comportamento claros.
- [ ] Sem erros de JavaScript, links quebrados, imagens ausentes ou conteúdo inventado.
- [ ] Acessibilidade básica e movimento reduzido conferidos.
- [ ] Dados comerciais conferidos com a pessoa responsável.
- [ ] README e documentos diretamente relacionados atualizados.

## Segurança e privacidade

- Nunca incluir credenciais no frontend ou em arquivos versionados.
- Não recolher informações pessoais sem necessidade, aviso, finalidade e tratamento apropriados.
- Evitar scripts de terceiros e integrações não aprovadas; abrir destinos externos com proteção contra acesso à página de origem.
- Revisar dependências, conteúdo de entrada e saída, headers de publicação e configurações antes de colocar recursos de backend em produção.
