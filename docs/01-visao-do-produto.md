# 01 — Visão do produto

## Propósito

O Espaço Himê é uma presença digital mobile-first para apresentar o trabalho da nail designer e maquiadora, tornar serviços e valores fáceis de consultar e encaminhar clientes ao contato de agendamento.

## Público e objetivos

- Cliente que descobre a profissional pelo Instagram e quer consultar serviços e preços.
- Cliente que compara estilos e procura inspiração antes de agendar.
- Profissional que precisa apresentar seu trabalho e converter visitas em conversas.

**Objetivos do site:** apresentar a identidade e a profissional; exibir portfólio autêntico; explicar o catálogo sem excesso de blocos; facilitar o contato com contexto do serviço escolhido.

**Fora do escopo atual:** disponibilidade de agenda em tempo real, confirmação/cancelamento automático, pagamento, cadastro de clientes, área administrativa e importação automática de posts.

## Conteúdo e percurso principal

1. Hero apresenta proposta, imagem da profissional e atalho para serviços.
2. Portfólio mostra fotografias de unhas em composição equilibrada.
3. Apresentação aproxima a cliente da profissional e de sua proposta.
4. Serviços agrupam nail design e maquiagem com valores e manutenção claros.
5. Cada serviço oferece uma ação de WhatsApp com mensagem pré-preenchida.
6. Instagram e rodapé apontam para o perfil oficial e reforçam o horário.

## Arquitetura atual

O primeiro entregável é uma página estática na raiz: `index.html`, `styles.css` e `script.js`. Não há backend, framework, dependências, persistência de dados nem processamento de reservas. O navegador abre a conversa do WhatsApp, mas não reserva horário.

Referências visuais e imagens originais estão em `referencias/`. Use-as somente conforme autorização da titular. A composição do protótipo usa crops e proporções CSS; preserve os arquivos de origem.

## Processo de desenvolvimento

1. Confirme a necessidade, impacto em mobile, conteúdo e critério observável de aceite.
2. Consulte este documento e os padrões específicos do módulo.
3. Reutilize a estrutura e os componentes existentes antes de adicionar dependências.
4. Implemente a menor alteração completa, incluindo estados vazios e falhas aplicáveis.
5. Valide o fluxo em mobile e desktop, acessibilidade, links, conteúdo e imagens.
6. Solicite revisão independente quando o escopo, risco ou alteração justificarem.
7. Atualize o README e a documentação relacionada na mesma entrega.

## Evolução sugerida

1. Confirmar telefone, endereço, políticas, direitos de imagem e textos com a profissional.
2. Publicar o site estático, otimizar os arquivos de imagem e definir domínio/analytics conforme consentimento.
3. Com requisitos claros, decidir se é necessário um fornecedor de agenda ou backend próprio.
4. Em qualquer solução de agendamento, tratar disponibilidade, conflitos, fuso horário, privacidade, erros, consentimento e notificações de forma explícita.
