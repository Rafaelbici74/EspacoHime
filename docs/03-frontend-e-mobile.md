# 03 — Frontend, mobile e acessibilidade

## Princípios obrigatórios

- Comece pelo viewport móvel; amplie o layout em breakpoints apenas quando o conteúdo precisar.
- Use HTML semântico, landmarks (`header`, `nav`, `main`, `section`, `footer`) e ordem de leitura natural.
- Mantenha conteúdo essencial e ações disponíveis sem JavaScript quando razoável. Scripts aprimoram interação, não escondem informação crítica.
- Prefira HTML/CSS/JavaScript nativos e dependências justificadas. O protótipo não requer build nem pacote externo.
- Centralize tokens visuais e regras de interação; evite estilos inline e seletores excessivamente acoplados à posição.

## Layout responsivo

- Use grid/flex, unidades relativas e limites de largura; evite larguras rígidas que causem overflow.
- Teste pelo menos 320 px, 375–390 px, tablet e desktop largo.
- Revise navegação móvel com teclado e toque, quebras de texto, cards de serviços, preços, fotos e rodapé.
- Na seção de agendamento, mantenha a foto de apresentação junto ao título no desktop e antes das opções de serviço em telas menores.
- Não dependa de hover; ofereça equivalentes para toque, foco e teclado.
- Use `100svh` somente com fallback/alternativa adequada para barras móveis e respeite orientação e zoom.
- Evite deslocamento de layout: declare `width`/`height` ou `aspect-ratio` em imagens.

## Acessibilidade

- Inclua `lang="pt-BR"`, link para pular ao conteúdo, navegação identificada e foco visível.
- Botões de estado expõem `aria-expanded` e `aria-controls`; mensagens de validação devem apontar os erros e instruções.
- Links precisam de finalidade compreensível; ícones decorativos ficam ocultos de tecnologias assistivas.
- Mantenha contraste verificável, texto ampliável, navegação por teclado e áreas de toque confortáveis.
- Respeite `prefers-reduced-motion`; animação não pode ser requisito para compreender conteúdo.
- Escreva texto alternativo que descreva o conteúdo sem adivinhar o que a fotografia não mostra.
- Carrosséis devem ter controles de teclado/toque, estado anunciado por tecnologia assistiva, quantidade visível coerente e nenhuma reprodução automática.
- Em telas pequenas, preserve três fotos por etapa em duas colunas, centralizando a terceira; priorize imagens legíveis e sem legendas sobrepostas.
- Reúna WhatsApp, Instagram, horários e endereço em um único bloco de contato. A apresentação da profissional deve vir logo abaixo dessa seção, sem repetir chamadas para a mesma ação.

## Imagens e performance

- Reutilize caminhos sob `referencias/`; confirme que cada caminho existe e carrega.
- Carregue com prioridade somente a imagem principal acima da dobra; demais imagens devem ser lazy.
- Para produção, crie derivados responsivos (por exemplo, WebP/AVIF com fallback) e defina `srcset`/`sizes` quando houver mais de uma resolução.
- Evite bibliotecas de UI ou scripts de terceiros sem necessidade mensurável.

## JavaScript e interações

- Mantenha o código estrito, funções pequenas e seletores ligados a comportamento claros.
- Menu móvel deve ter estado acessível, fechar ao escolher destino e suportar Escape.
- Links de contato devem preservar o serviço escolhido na mensagem; nunca afirmar que o horário foi reservado sem confirmação.
- Links que abrem nova aba usam `rel="noopener noreferrer"`.
- Trate falhas e entradas inválidas de forma explícita, sem defaults que escondam erros.

## Critérios de aceite de interface

- Nenhum scroll horizontal involuntário nos tamanhos alvo.
- Navegação e ações utilizáveis apenas por teclado e em telas sensíveis ao toque.
- Conteúdo continua legível quando fontes externas não estão disponíveis.
- Serviços, preços e horários correspondem ao cadastro em `06-estabelecimento-e-servicos.md`.
- Fotos têm enquadramento intencional e texto alternativo adequado.
