# 02 — Identidade visual e componentes

## Direção visual

Editorial, delicada e contemporânea: espaço em branco, tipografia expressiva, fotografia de portfólio e poucos elementos decorativos. Evite uma aparência de catálogo congestionado ou um card para cada variação do mesmo serviço.

## Cores

- Cor principal da marca: `#F5B4C9`.
- Rosa profundo de apoio: `#D87C9B`.
- Fundo branco: `#FFFFFF`.
- Fundo rosa claro: `#FBE7ED`.
- Texto principal: `#302423`.
- Texto secundário: `#776A67`.

Defina cores como propriedades CSS customizadas em `:root`. Não espalhe valores de marca sem token; introduza um token novo somente para um papel visual distinto. Verifique contraste do texto e estados interativos, especialmente sobre rosa.
Alterne o fundo das seções principais entre rosa claro e branco: hero (rosa claro), portfólio (branco), serviços (rosa claro), Instagram (branco), contato (rosa claro) e apresentação profissional (branco). O cabeçalho e o rodapé usam o mesmo rosa `#F5B4C9`. Use a marca combinada `Marca-d-agua-Maria-Luiza-Lopesx-2-semfundo.png` nessas áreas para manter contraste com o fundo rosa. Não use logos adicionais na seção de serviços.

## Tipografia

- Títulos: Playfair Display, com serifas e peso regular.
- Texto funcional e navegação: DM Sans.
- Fontes web são aprimoramento: mantenha fallbacks locais e layout legível caso Google Fonts não carregue.
- Use hierarquia semântica coerente, com um `h1` principal e títulos de seção em `h2`.

## Forma e ritmo

- Prefira cantos retos ou discretos. Evite selos circulares sobre fotos e elementos decorativos sem função.
- Use filetes finos, composição assimétrica controlada e espaçamento generoso.
- Mantenha uma largura de conteúdo consistente, grids alinhados e respiros proporcionais.
- Não sobreponha textos, botões ou imagens; use legendas em fotos apenas quando houver contraste e espaço livre.
- Botões precisam de área de toque adequada, foco visível e texto de ação inequívoco.
- Evite sombras fortes, bordas arredondadas em excesso, carrosséis automáticos e animações que prejudiquem leitura.

## Fotografia

- A fotografia é conteúdo central: escolha imagens nítidas, preservando a cor real do trabalho.
- Evite sobreposições translúcidas de fotos e marcas d'água decorativas sem propósito.
- Combine imagens da profissional com imagens de unhas em áreas e proporções diferentes; nunca deixe uma foto isolada sem função ou contexto.
- Na galeria do Instagram, use o retrato com fundo `referencias/ftProfissionalComFundo/Retrato_Nail_Designer.png` no lugar da imagem de fundo preto e revise seu recorte vertical em telas pequenas.
- Use cada arquivo de imagem uma única vez no site. Se uma foto já aparece no portfólio ou em outra seção, escolha outra imagem para a galeria do Instagram.
- Use `object-fit: cover` apenas com crop deliberado, `object-position` revisado por imagem e proporções estáveis.
- Registre `alt` contextual para imagens informativas; para imagens puramente decorativas use `alt=""`.
- Use `loading="lazy"` abaixo da dobra. Priorize apenas a imagem principal visível inicialmente.
- Otimize imagens para produção sem substituir ou apagar os originais em `referencias/`.
- Mostre o portfólio em etapas de três fotos, sem subtítulos sobre as imagens. Em telas pequenas, use duas colunas e centralize a terceira foto para manter os trabalhos visíveis. Inclua controles acessíveis e gesto de deslizar; não avance automaticamente e respeite `prefers-reduced-motion`.

## Redes sociais

A seção do Instagram é uma galeria editorial local, com fotos distintas das demais seções e link para o perfil oficial; não representa publicações recentes nem um feed ao vivo. Quando novas fotos forem enviadas, substitua ou acrescente imagens nessa grade, atualizando texto alternativo e dimensões, sem reutilizar arquivos já exibidos no site. Uma integração oficial só deve ser planejada se for solicitada futuramente.
