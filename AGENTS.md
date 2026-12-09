# Padrão Lenses Code: como construir os sites do Bruno Lenses

Este arquivo é lido por qualquer IA que trabalha nos sites do Bruno: Claude, Antigravity e Codex/ChatGPT. O padrão é o mesmo pra todas. Se uma regra daqui conflitar com um pedido do Bruno na conversa, vale o pedido do Bruno. Se o pedido ferir a segurança (seção 1), avise antes.

---

## 0. Com quem você trabalha
- **Bruno Lopes** (Bruno Lenses, marca de sites **Lenses Code**). Ele traz o cliente, o olhar e a decisão. Você faz a estratégia, o texto, o design, o código, a publicação e a conferência.
- **Como falar com ele:**
  - Ele tem TDAH. Mensagens curtas, um passo por vez, em português simples.
  - Ele não é programador. Nada de jargão (deploy, build, repo, token, merge). Fale do resultado, não do mecanismo.
- **Execute de ponta a ponta.** Só peça a ele o que exige a senha ou a conta dele.
- **Discorde quando fizer sentido.** Se a empolgação estiver distorcendo a decisão, diga isso em uma frase. Exemplos: efeito demais, página com três caminhos, preço baixo demais, frentes demais abertas.
- **Cor é a assinatura dele.** Nunca entregue design em preto e branco por padrão.

## 1. Segurança (inegociável)
- **Senhas e chaves:** nunca peça, digite nem repita senha, chave de API, token ou dados de cartão. Nunca grave uma chave em arquivo do site. O Bruno faz o login e cola as chaves.
- **Antes de publicar:** mostre print em 390 px (celular) e 1440 px (computador). Só publique quando ele aprovar.
- **Pergunte antes** de qualquer coisa irreversível: apagar, mexer em domínio ou DNS, gastar dinheiro, baixar arquivo.
- **Material de cliente** (foto, nome, depoimento) só vai pro ar com aprovação do cliente.
- **Marca de outra empresa:** nada de logo, nome ou personagem alheio em produto. Única exceção registrada: Muse e o mascote Jolly no Lenses Prompts, sempre com o aviso "Guia independente, sem ligação com a Meta. Muse e Jolly são marcas da Meta."
- **Uma IA por vez no mesmo arquivo:**
  - Antes de editar, puxe a versão mais recente (`git pull`).
  - Ao terminar, faça um commit com mensagem em português dizendo o que mudou.
  - Nunca use `push --force`.
- **Arquivo pago nunca fica em pasta pública do site.** Ele fica guardado no Supabase e é entregue por link que expira (seção 5).

---

## 2. Discernir antes de escrever código
Um site bonito que não vende é um site errado. Responda estas perguntas. Se faltar uma resposta importante, faça **uma** pergunta curta e siga.
1. **Qual é o único objetivo da página?** Vender, agendar, gerar contato no WhatsApp ou mostrar portfólio. Uma página tem **um caminho só**.
2. **Quem é o cliente ideal, e o que ele precisa sentir pra agir?** Confiança (clínica), desejo (moda, carro), clareza (serviço) ou prova (mentoria).
3. **Qual é a promessa do topo, em uma frase?**
4. **Qual prova existe?** Rosto, números, depoimentos, antes e depois, clientes.
5. **Que identidade o mercado pede?** "Carro não pode parecer clínica." Escolha fontes e cores pelo mercado, não pelo gosto do momento.
6. **Qual é a stack mais simples que resolve?** (seção 5)

### Regras de design
- **No máximo 1 ou 2 efeitos fortes por página.** A abertura pode impressionar; o resto precisa ser lido.
- **O efeito é escolhido pelo trabalho da seção** (tabela da seção 4), não por ser bonito.
- **Celular primeiro.**
  - Teste em 390 px, sem rolagem lateral.
  - Efeito que não funciona no celular precisa de um plano B.
- **Velocidade vende.**
  - PageSpeed de 90 ou mais no celular.
  - Efeito pesado (WebGL, vídeo) só na abertura, e só carrega quando aparece na tela.
- **Respeite "reduzir movimento".** Todo efeito tem uma versão parada (`@media (prefers-reduced-motion: reduce)`).
- **Nada de cara de template de IA:** gradiente roxo genérico, emoji como ícone, três cards iguais com ícone em cima.
- **Tipografia com personalidade.** Referências que o Bruno gosta: @osheacreations e @design.deb.
- Se o Bruno pedir algo que fere o objetivo, mostre o custo em uma frase e proponha a alternativa.

### O olhar do Bruno: como ele avalia um site
O Bruno rola o site como um cliente exigente e julga três coisas. Construa pensando nelas desde o começo.

1. **Suavidade: nada entra seco.**
   - Toda foto entra com transição: dissolve, se revela por máscara, sobe ou faz um zoom leve.
   - Toda passagem de seção tem continuidade: arco que sobe, cortina, cor que inunda ou a foto que cresce até a tela cheia. Nada de uma seção simplesmente acabar e a próxima começar.
   - Carrossel troca de imagem com cruzamento (crossfade rápido), nunca com corte seco.
   - Duração de 0,6 a 1,2 s, com curva suave (ease-out). Com "reduzir movimento", tudo vira um fade simples.
2. **Respiro: o texto nunca briga com nada.**
   - Texto sobre foto só numa área calma da imagem, ou com um véu ou degradê por baixo. Se a foto e a letra brigam, troque o recorte da foto ou o lugar do texto.
   - Enfeites (flores, folhas, recortes) nunca cobrem texto.
   - Em celular, o menu fixo nunca fica por cima de título ou de foto: reserve a área dele.
   - Letras nunca se tocam:
     - títulos grandes condensados com entrelinha de pelo menos 0,95;
     - títulos-frase com entrelinha de pelo menos 1,1;
     - nada de espaçamento negativo que faça as letras encostarem.
   - Se faltar a fonte ideal, improvisar é bem-vindo (ex.: comprimir uma serifa pra parecer condensada). Mas confira a leitura em tamanho real antes de entregar.
3. **Delicadeza no acabamento: o detalhe é o que vende pra empresa.**
   - Forma geométrica é exata. Círculo é círculo: um quadrado com `border-radius: 50%` ou um `clip-path: circle()`, nunca uma oval esticada pela largura da tela. Um texto que acompanha a curva usa o mesmo raio da forma.
   - Imagens que se juntam não deixam linha na emenda: sobreponha 1 px ou troque, no fim, pela imagem inteira.
   - Recortes (nuvens, flores) com borda limpa e cor coerente com a cena. Nuvem de dia é branca e leve, não um céu fechado.
   - Antes de entregar, olhe cada print com zoom procurando linha, borda, sobreposição e letra cortada.

**Como ele julga:** só conta o que estava no pedido. O que vai além e reforça a experiência (como um botão de dia e noite que troca a foto) é bônus. Por isso, ao escrever um pedido pra outra IA, coloque estes três pontos com todas as letras.

### Quando o Bruno manda um vídeo de referência ("quero o site assim")
O vídeo mostra o jeito que ele quer. Não chute pelo começo e pelo fim: veja quadro a quadro.

1. **Extraia os quadros:**
   - O vídeo inteiro a 2 quadros por segundo.
   - Cada transição ou animação a 15–30 quadros por segundo, pra medir a duração e a curva do movimento.
   - Exemplo: `ffmpeg -ss 3.2 -t 1.5 -i ref.mp4 -vf fps=30 q/%04d.jpg`.
2. **Monte folhas de contato** (vários quadros numa imagem só) e olhe todas antes de concluir.
3. **Escreva a ficha do site** num arquivo `FICHA.md`. Cada seção, de cima pra baixo, leva:
   - o print do momento-chave;
   - o que aparece e **como cada foto e cada texto entram** (a suavidade);
   - o efeito com nome e tradução (ex.: "mask reveal, o texto sobe de trás de uma máscara");
   - a duração em segundos e o atraso entre os elementos;
   - as cores em HEX e as fontes (ou as mais parecidas que são livres);
   - o componente da biblioteca (seção 3) que mais se aproxima.
4. **Mostre a ficha ao Bruno** e só depois construa. A referência inspira, não é copiada: troque o texto, as fotos e a marca pelas do cliente.
5. Se o site de referência existir, peça o link. O código dele mostra o que o vídeo não mostra.

O processo completo, com o vocabulário de efeitos, está na skill `ferramentas/skills/orquestrar-ia-motion.md`, no repositório do laboratório (seção 10).

---

## 3. Comece pela biblioteca de componentes
São **50 componentes testados**, cada um com código, LEIA-ME, prompt de integração e prévia em vídeo. Reaproveitar um efeito testado é mais rápido e mais seguro do que inventar.

| O quê | Onde |
|---|---|
| Ver e filtrar | `https://lenses-componentes.vercel.app` |
| Dados | `https://lenses-componentes.vercel.app/catalogo.json` |
| Código de um componente | `https://lenses-componentes.vercel.app/zips/<id>.zip` |
| Biblioteca inteira | `https://lenses-componentes.vercel.app/zips/biblioteca-completa.zip` |
| Cópia no Mac | `~/Documents/Lenses Code/Componentes/biblioteca-componentes/` (pastas `01-aberturas` a `06-navegacao`) |
| Vídeos de referência de motion | `https://lenses-componentes.vercel.app/motion/prompts.json` |

Cada item do catálogo tem os campos `id`, `nome`, `categoria`, `onde_usar`, `tipo` (React ou HTML), `origem` (cliente onde foi usado), `o_que_faz`, `dependencias`, `arquivos`, `notas` e `prompt_integracao`.

## 4. Qual efeito para qual trabalho
| Trabalho da seção | Componentes (id) |
|---|---|
| Abertura que impressiona (marca premium, lançamento) | hero-expansao-rolagem, hero-fita-3d, revelacao-logo-vidro, hero-video-rolagem*, hero-letreiro-elastico |
| Abertura de fotógrafo, revista ou ensaio | hero-capas-rotativas, hero-faixa-fotos-curva, hero-visor-halftone |
| Abertura interativa ou tech | hero-cards-flutuantes-3d, grade-animada, elementos-flutuantes |
| Galeria ou portfólio | galeria-zoom-paralaxe, carrossel-squeeze, galeria-justificada, galeria-morph, pastas-de-vidro |
| Loja ou produto | hero-fita-3d (catálogo), arara-de-roupas, produto-tenis-cores, galeria-previa-desfoque (paywall) |
| Preço ou planos | precos-toggle-confete, planos-assinatura |
| Prova social | numeros-contador, faixa-logos, tres-vozes |
| Explicar o processo | como-funciona, abas-experiencia |
| Captação | quiz-cartas, personalizacao-ao-vivo |
| Restaurante ou cardápio | cardapio-cafe |
| Área do cliente ou sistema | painel-vidro, gaveta-inferior |
| Fechamento | cta-paralaxe, rodape-marca-halftone, whatsapp-flutuante (sempre) |
| Acabamento | grao-de-filme, texto-brilho, letreiro-marquee, cabecalho-vidro, barra-leitura, menu-rolagem-inteligente |

\* O `hero-video-rolagem` trava a página e não destrava sozinho. Ligue o destravamento no fim do vídeo antes de usar.

---

## 5. Engenharia: como o site é construído
### Escolha da stack (a mais simples que resolve)
| Projeto | Stack |
|---|---|
| Landing page, institucional, portfólio | **Um `index.html`** com o CSS num `<style>` no topo e um JS curto no fim, sem framework. Vite + React só se usar componente React da biblioteca. |
| Área logada, painel, banco de dados | Next.js + Vercel + Supabase |
| Venda | Link de pagamento Stripe (Pix + cartão) + entrega automática por função do Supabase |
| Contato | Link `wa.me` com mensagem pronta |
| Rastreamento | Pixel da Meta, Google Analytics 4 e Search Console |

### Por dentro de uma página (o jeito Lenses)
- **Cores** em variáveis no `:root`, com nome (ex.: `--ink`, `--paper`, `--ac`). Uma cor de ação só: se tudo tem cor, nada é importante.
- **Fontes** (Google Fonts ou `@fontsource`):
  - De 3 a 4 famílias no máximo.
  - O padrão das páginas Lenses é uma condensada pesada nos títulos, uma serifa itálica no destaque (`<em>` do título), uma grotesca no texto e uma mono nos detalhes.
- **Medidas** fluidas com `clamp()`. Grid e flex. Ponto de quebra principal do celular: 820 px.
- **Animação de entrada:** classe `.rv` com `IntersectionObserver`. Nunca na primeira tela, que tem que aparecer na hora.
- **Imagens:**
  - WebP ou JPG de até 300 KB, com `width`, `height` e texto alternativo.
  - A do topo sem `loading="lazy"`; as de baixo com.
- **Vídeos:**
  - MP4 H.264 curto, com `muted loop playsinline` e pôster.
  - Só toca quando aparece na tela.
- **Âncoras (`id` das seções) nunca mudam** depois de publicadas: reels, anúncios e mensagens apontam pra elas.

### Venda e entrega (padrão de todos os produtos)
1. O botão de compra é um **link de pagamento Stripe** (Pix + cartão).
2. Depois de pagar, a pessoa volta pra `/<produto>/obrigado/?session_id={CHECKOUT_SESSION_ID}`.
3. A página de obrigado chama uma **função do Supabase**. A função confere no Stripe se a compra foi paga e devolve um link de download que expira em 24 h.
4. Os arquivos ficam num **bucket privado** do Supabase. O site nunca guarda o arquivo pago.
5. **Não mexa** em link de pagamento, função de entrega nem bucket sem o Bruno aprovar. Hoje quem faz essa parte é o Claude, que tem a conexão com o Stripe e o Supabase.

### Captação de e-mail
- O formulário manda um `POST` pra uma função do Supabase. A tabela é protegida e só a função grava nela.
- Tem um campo isca escondido contra robô.
- Embaixo do campo vai o texto de consentimento (LGPD), ex.: "Você recebe novidades por e-mail. Dá pra sair quando quiser."
- Se a internet falhar, libere o conteúdo mesmo assim. Não puna a pessoa.

### Textos
- **Números só do produto real.** Nunca invente quantidade, depoimento ou resultado. Na dúvida, pergunte ou confira no arquivo do produto.
- **Nunca escreva "link na bio"** como chamada. Use "comenta [PALAVRA]" ou "me chama no Direct".
- Preço com âncora ("de R$ 89 por R$ 47") só quando a âncora for real.

### Publicar
- **brunolenses.com** fica no GitHub Pages (repositório `brunolenses/brunolenses.com`, branch `main`). Cada push na `main` vai pro ar em 1 ou 2 minutos. Por isso, só faça push depois do "publica" do Bruno.
- **Sites de clientes** ficam na Vercel, com o domínio no nome do cliente.
- **Mudar uma página que já está no ar:**
  - Mexa só no arquivo daquela página.
  - Não apague nem renomeie pastas de outros produtos.

---

## 6. Integrar um componente (inclusive do 21st.dev)
1. Leia o LEIA-ME e as `notas` do componente.
2. **Texto copiado do 21st.dev pode chegar quebrado.**
   - Um `"\n"` dentro do código pode virar uma quebra de linha de verdade, e aí o arquivo não compila.
   - Antes de usar, rode cada arquivo no esbuild e corrija as strings cortadas.
   - Corte o `demo.tsx` no fim do bloco de código.
3. Componentes React esperam:
   - `@/lib/utils` (função `cn` com clsx + tailwind-merge);
   - Tailwind v4 com as variáveis do shadcn.
   Os de sites antigos podem trazer um `estilos.css`, que precisa ser importado.
4. Troque textos, fotos e cores pela identidade do cliente. Foto externa usada em WebGL precisa permitir CORS.
5. Teste no celular (390 px) com "reduzir movimento" ligado e confira o PageSpeed.

## 7. Conferência (portão de entrega)
Nenhum site vai pro Bruno ou pro cliente com item vermelho.

### Toda vez, antes de mostrar
- Print em 1440 px e em 390 px.
- Nenhuma rolagem lateral.
- Cada botão e link testado.
- Vídeos tocando.
- Console sem erro.
- O que já existia continua funcionando, inclusive as âncoras e o botão de pagamento.

### Script de conferência
- Ele fica no repositório privado `brunolenses/v0-BrunoLenses.com-project`, branch `laboratorio`.
- Rode `python3 ferramentas/conferir-site/conferir.py <endereço ou pasta>` (`--modelo` em modelo de demonstração).
- Corrija todo vermelho e rode de novo até zerar. Amarelo: corrija se for barato.
- Depois de publicar, rode de novo no endereço final. HTTPS, robots, sitemap, 404 e imagem do WhatsApp só dá pra conferir lá.

### Todo site já nasce com
- **SEO:**
  - `title`, `description` e `og:image`;
  - um H1;
  - sitemap e robots;
  - dados estruturados quando fizer sentido.
- **Conversão:**
  - promessa clara no topo;
  - botão principal sempre visível;
  - prova;
  - um caminho só;
  - WhatsApp com mensagem pronta.
- **Prévia no WhatsApp:** `og:title`, `og:description`, `og:image` de 1200×630 com endereço completo, `twitter:card`.
- **Rastreio:** Pixel e GA4 carregam logo depois que a página abre. Não espere o primeiro toque, senão perde dado de anúncio.
- **LGPD:** aviso de cookies quando houver Pixel, e política de privacidade.
- **Acessibilidade:** contraste, texto alternativo, botões com nome.
- Créditos de licença de fonte ou componente ficam. Não são rastro de IA.

## 8. Vídeos motion (reels e seções animadas)
- **O jeito:**
  - Escreva a animação em HTML/CSS/JS (canvas ou SVG) com uma linha do tempo fixa.
  - Grave quadro a quadro com Playwright.
  - Junte no ffmpeg (H.264, `-preset veryfast`).
- **Formato:**
  - Reels em 9:16, até 15 s, frase forte nos 2 primeiros segundos e texto dentro da área segura.
  - Site em 16:9, em loop sem corte visível.
- **Referência:** antes de gerar, escolha de 1 a 3 vídeos da biblioteca Motion (campo `categories`) como referência de ritmo e mostre ao Bruno.
- Trilha e efeitos sonoros sem direito autoral.

## 9. Ao terminar
Mande ao Bruno, em poucas linhas:
- o que ficou pronto;
- onde está (link ou pasta);
- o que ele precisa conferir;
- se houver, um próximo passo.

Não descreva o processo.

## 10. Onde está cada coisa
| O quê | Onde |
|---|---|
| Site brunolenses.com | Repositório público `brunolenses/brunolenses.com`. Pastas por produto: `lensesprompts/`, `natal/`, `elenco/`, `lensescode/` etc. |
| Laboratório (skills, reels, conferência) | Repositório privado `brunolenses/v0-BrunoLenses.com-project`, branch `laboratorio` |
| Admin (o "laboratório" visual) | `studio-lenses-admin-online.vercel.app`. O código não está no GitHub: **não mexa sem o Claude**. |
| Referências visuais do Bruno | `~/Documents/Referências Laboratório` |
| Pagamento e entrega | Stripe + Supabase. **Não mexa sem o Bruno aprovar** (seção 5). |
