# Espaço Himê

Site-portfólio mobile-first para o Espaço Himê, com apresentação da profissional, trabalhos, serviços, preços e contato para agendamentos pelo WhatsApp.

## Protótipo

O protótipo atual é estático e não requer instalação de dependências:

1. Abra `index.html` diretamente no navegador; ou
2. Sirva a pasta raiz com qualquer servidor HTTP estático.

Inclui navegação responsiva, galeria com as imagens de `referencias/`, serviços com preços e links de WhatsApp com mensagem inicial preenchida. Como o número comercial ainda não foi fornecido, o WhatsApp abre a conversa/seleção de contato sem direcionar a um número específico.

A seção do Instagram é uma prévia visual feita com imagens locais e um link para o perfil oficial; ela não busca publicações em tempo real. A integração oficial exige uma solução compatível com as regras e credenciais da plataforma.

## Estrutura

- `index.html`, `styles.css`, `script.js`: protótipo web estático.
- `referencias/`: imagens e referências visuais recebidas para o projeto.
- `docs/`: visão do produto, padrões por módulo e informações operacionais do estabelecimento.

## Padrões e informações

Leia primeiro o [índice da documentação](docs/README.md). Os dados de serviços, preços e horários têm como fonte de verdade [estabelecimento e serviços](docs/06-estabelecimento-e-servicos.md). Atualize este README e a documentação relacionada sempre que o funcionamento ou a estrutura do projeto mudar.

## Próximas etapas antes da publicação

- Confirmar o número de WhatsApp com DDI e DDD.
- Confirmar localização/endereço, política de agendamento e eventuais condições comerciais.
- Revisar valores, serviços, textos e autorização de uso das imagens com a profissional.
- Decidir se o Instagram ficará como link para o perfil, incorporações oficiais ou integração de feed aprovada.
- Escolher hospedagem e, se necessário, definir arquitetura de backend/agendamento.

## Tecnologias do protótipo

HTML semântico, CSS responsivo e JavaScript nativo, sem bibliotecas ou chamadas a serviços externos.
