# Espaço Himê

Site-portfólio mobile-first para o Espaço Himê, com apresentação da profissional, trabalhos, serviços, preços e contato para agendamentos pelo WhatsApp.

## Protótipo

O protótipo atual é estático e não requer instalação de dependências:

1. Abra `index.html` diretamente no navegador; ou
2. Sirva a pasta raiz com qualquer servidor HTTP estático.

Inclui navegação responsiva, carrossel manual de portfólio com três fotos por etapa, serviços com preços e links de WhatsApp direcionados ao número comercial informado. O carrossel aceita controles e gesto de deslizar, sem reprodução automática. Cada serviço compõe uma mensagem própria; unhas com aplicação e manutenção exibem uma escolha antes de abrir a conversa.

A seção do Instagram é uma galeria editorial local, com imagens distintas das outras áreas e link para o perfil oficial. Não busca publicações em tempo real; a grade pode receber as próximas fotos enviadas sem repetir imagens já usadas no site.

A logo oficial está no cabeçalho e no rodapé; o símbolo da mão também identifica a seção de unhas. A interface usa rosa e tons neutros; elementos visuais não devem cobrir textos ou ações.

## Estrutura

- `index.html`, `styles.css`, `script.js`: protótipo web estático.
- `referencias/`: imagens e referências visuais recebidas para o projeto.
- `docs/`: visão do produto, padrões por módulo e informações operacionais do estabelecimento.

## Padrões e informações

Leia primeiro o [índice da documentação](docs/README.md). Os dados de serviços, preços e horários têm como fonte de verdade [estabelecimento e serviços](docs/06-estabelecimento-e-servicos.md). Atualize este README e a documentação relacionada sempre que o funcionamento ou a estrutura do projeto mudar.

## Próximas etapas antes da publicação

- Confirmar política de agendamento e eventuais condições comerciais.
- Revisar valores, serviços, textos e autorização de uso das imagens com a profissional.
- Atualizar a galeria do Instagram quando novas fotos forem enviadas, mantendo imagens únicas e revisando os recortes em mobile.
- Escolher hospedagem e, se necessário, definir arquitetura de backend/agendamento.

WhatsApp comercial informado: **(18) 99758-1442**. O endereço informado para o protótipo é Rua Tupinambaranas, 619, Clínica Gabriela, Tupã, São Paulo; a seção de contato inclui atalhos para o WhatsApp e para buscar o local no Google Maps.

## Tecnologias do protótipo

HTML semântico, CSS responsivo e JavaScript nativo, sem dependências nem chamadas a APIs no protótipo. Há links externos para WhatsApp, Instagram, Google Maps e Google Fonts.
