---
name: dantasdev-marca
description: Marca dantasdev (Augusto Dantas, web designer em Leiria). Usar sempre que se criem ou alterem posts, carrosséis, stories, anúncios ou outras imagens para o Instagram e redes sociais, ou quando se peça algo "na minha marca" ou "no meu estilo". Traz cores, letras, tom de voz, regras, um modelo HTML e o exportador de PNG.
---

# Marca dantasdev

O estilo oficial dos carrosséis é o **fluido**: letra grande à esquerda, cor inteira por slide e um fundo que atravessa todos os slides e conta a história do tema. Aprovado pelo Augusto com três carrosséis (SEO, IA e segurança).

O estilo anterior (escuro, ao centro, iPhone e vidro) fica só para peças soltas feitas com `modelo.html`, até serem refeitas. Se os dois chocarem, ganha o fluido.

## Fazer um carrossel

1. Escolhe o tema na área do Augusto (sites, SEO, IA, segurança, preços). O conteúdo é para donos de negócios em geral, não para um cliente dele.
2. Escolhe **uma linha contínua** que represente o tema e escreve a história dela, do primeiro ao último slide. Cada carrossel tem a sua:

   | Modelo | Linha | História |
   | --- | --- | --- |
   | `carrosseis/seo.py` | rota verde num mapa | sai do telemóvel, faz três paragens, chega ao destino |
   | `carrosseis/ia.py` | onda de voz | a pergunta cresce até encher o slide seguinte de cor |
   | `carrosseis/seguranca.py` | túnel com texto | a mensagem entra legível, viaja cifrada, chega legível |

3. Copia o modelo mais próximo com outro nome e muda textos, linha e componentes. Não repitas a linha de outro carrossel.
4. Gera e exporta, dentro de `carrosseis/`: `python3 novo.py && node exportar.cjs novo.html <pasta-de-saída>`. O exportador avisa de textos perto da margem e cria `tira.png`, com todos lado a lado.
5. Abre a tira e cada PNG, revê com a lista no fim e só depois mostra.

Entrega os PNG numerados, um zip e uma legenda pronta a colar. A tira é só para rever, não se publica. Não guardes as peças exportadas no git, a não ser que o Augusto peça.

### Estrutura que funciona

1. Pergunta que o dono de um negócio faz a si mesmo ("A IA conhece o seu negócio?")
2. O que quase ninguém sabe, dito de forma simples, com código ou exemplo verdadeiro
3. Uma ideia forte com uma palavra ou número gigante
4. Erros a evitar ou passos, fáceis de guardar
5. Prova real, só quando existe e está confirmada
6. Um teste que a pessoa faz na hora, e o convite ("Envie-me o link")

### Desenho

- Fundos por slide: `#0b0f0d`, `#e6ece9` e `#00e660`. Alterna; um só slide todo verde por carrossel, e nunca o último.
- Título à esquerda, Funnel Display 500, 108 a 148 px, até duas linhas, letras juntas (-0,045em). Margem de 56 px.
- Texto de apoio 46 a 60 px. Código em Geist Mono.
- **Sem cartões.** O texto vive direto no fundo. Um componente moderno grande por slide, no máximo: interruptor, código de seis números, linha do tempo, medidor, barra do browser, barra de mensagem.
- Destaques: marcador verde por trás do texto (`<u>`) e risco verde (classe `r`).
- Fotografias gratuitas (Pexels, Poly Haven), tratadas com `carrosseis/foto.py`, ou objetos recortados. A imagem tem de ser mesmo do tema: cabos de rede não são segurança de sites.
- Nada de ruído atrás do texto. Nada de ícones genéricos (cadeado, calendário) como peça principal.
- A linha contínua e as cores encaixam ao pixel entre slides. Texto nenhum toca na linha nem na curva.

## Mostrar um trabalho (molde fixo)

Pasta `trabalho/`. Todos os trabalhos usam a mesma estrutura de seis slides; muda o cliente. Exemplos: `dados/barbearia-of-brothers.cjs`, `dados/kromacar.cjs` e `dados/mimiart.cjs`.

| Slide | Papel | Fundo |
| --- | --- | --- |
| 1 | Um facto curioso do site, com o telemóvel | cor do cliente |
| 2 | O que o negócio tem de especial, em números | claro |
| 3 | O que o cliente dele encontra primeiro | preto |
| 4 | A funcionalidade mais original | cor do cliente |
| 5 | O que não se vê: três factos simples | claro |
| 6 | A pergunta passa para quem lê, com o convite | preto e verde |

- **A linha 3D veste-se de cliente** (na barbearia, as riscas do poste; no stand, uma estrada com um carro a andar) e só fica verde no último slide, onde desenha o balão de conversa. Padrões novos entram em `PADRAO`, no `cena.js`.
- **O iPhone é sempre o 3D da cena** (`tipo:'telemovel'`), inclinado, com ecrã real. Nunca um telemóvel plano feito em CSS.
- **Usa o design system do dantasdev.pt**: fundos `#090b0a`, `#f3f6f4` e `#00e660`, Funnel Display 600 nos títulos e Geist nos apoios (`letra:'site'` nos dados). As cores do cliente entram só nos ecrãs e nas peças.
- **Nada com aspeto de desenho feito à mão.** Quando uma fotografia servir melhor do que o 3D, usa só as que não pedem créditos (Pexels, `tipo:'imagem'`) e materiais em domínio público (Poly Haven, CC0). Aponta a origem nos dados. Exemplo: `dados/mimiart.cjs`, com fio de lã (`tipo:'fio'`) e novelos 3D (`pecas-la.js`).
- **Realista, em 3D e sem licenças a cumprir**: nada que obrigue a dar créditos ou a respeitar condições. Primeiro procura peças em domínio público (CC0); se não houver uma boa, modela de raiz, a partir do desenho de um objeto verdadeiro e com pormenor (relevo, parafusos, juntas, reflexos). Não uses formas simples nem fotografias coladas. Exemplo: `roda` e `carro` em `pecas-carro.js`.
- **Fala de funcionalidades do sistema, nunca de preços**, nem no texto nem nos ecrãs. Numa loja: escolha, pagamento, email ao cliente e painel de gestão.
- **Painel sem dados reais**: abre o projeto localmente, sem ligação à base de dados, com dados inventados.
- **As peças 3D são do ramo do cliente** e ficam num ficheiro próprio, como `pecas-carro.js` (chave, velocímetro, roda, carro, estrada). Basta um telemóvel por carrossel, se as peças contarem o resto.
- Não mostres conteúdo de teste do site (artigos sem foto, dados impossíveis), nem prestações ou taxas de crédito.
- Os ecrãs são do site real, nesse dia. A linha nunca tapa o título nem o preço que o ecrã mostra.
- Só factos confirmados no site ou pelo Augusto. O carrossel conta o que o site faz, não resultados que ninguém mediu.
- Fala-se ao dono de negócio que lê, não aos clientes do cliente.
- Confirma a autorização do cliente antes de publicar.

Dentro de `trabalho/`:
1. `node ecras.cjs https://site nome / /pagina:200` fotografa as páginas (o número é quanto descer).
2. Copia o ficheiro de dados, muda textos, ecrãs, cor e padrão.
3. `node caso.cjs dados/<cliente>.cjs <pasta-de-saída>` gera os PNG e a tira.

Só se mexeres no `cena.js`: numa pasta temporária, instala `three@0.170.0` e `esbuild@0.24.0` e volta a gerar o `cena.min.js`.

## Posts com a cidade 3D

Pasta `posts/`. Exemplo: `posts/processo.cjs`, os quatro passos do trabalho num percurso por uma cidade que vai crescendo. Gera-se com `cd trabalho && node caso.cjs ../posts/<nome>.cjs <pasta-de-saída>`.

- A linha 3D é uma rua: vira nas esquinas (`rota`) e cada peça pousa no chão com `chao:1`.
- `vazios` abre praças para as peças; `topo` impede os prédios de chegarem ao texto. Nenhum prédio tapa uma peça.
- O número do passo vai no pino do mapa, nunca numa bola solta por cima do título.
- A história está na cidade: baixa no princípio, em obras no passo 3, com as luzes acesas quando o site fica no ar.
- Peças em `pecas-mapa.js`: cidade, pino, balão, planta, janela (com blocos em `falta`) e grua.

## Vídeos (Reels)

Pasta `videos/`. Exemplo: `videos/processo.cjs`, o post da cidade 3D em movimento, com 1080 × 1920 e 30 fotogramas por segundo. Usa as mesmas peças e textos do post; o ficheiro só acrescenta os tempos.

1. `cd trabalho && node video.cjs ../videos/<nome>.cjs <pasta> --provas 1,3.4,8.75` gera fotogramas soltos. Vê sempre o meio de cada transição, não só os slides parados.
2. `node video.cjs ../videos/<nome>.cjs <pasta>` gera o vídeo e a capa. Os fotogramas já feitos ficam em `quadros/`; se mudares alguma coisa, usa uma pasta nova.
3. O vídeo sai sem som. A música escolhe-se no Instagram, para não haver problemas de direitos.

Movimento:

- **A linha comanda.** Desenha-se sozinha, a câmara segue-a e cada peça só aparece quando ela lá chega.
- **Uma coisa de cada vez**: título, peça, número do passo. Pára cerca de dois segundos por slide, para dar tempo de ler.
- **Entradas travam, saídas aceleram.** Nunca velocidade constante. Título 0,6 s, peças 0,3 a 0,6 s, viagem entre slides 0,95 s.
- **Cada peça mexe-se como o objeto verdadeiro**: o pino cai e assenta, a planta desenrola-se, a grua pousa o bloco, o balão nasce da ponta. O elástico é só um toque.
- **As cores mudam com um corte vertical**, como na tira do carrossel. Nunca misturadas: ficam cinzentas a meio.
- O título está legível no primeiro meio segundo. Texto entre os 270 px de cima e os 420 px de baixo.
- Nenhuma cena fica totalmente parada: a câmara aproxima-se devagar.

### Cenário realista: a loja (`videos/estore/`)

Rua, fachada, estore, interior, telemóvel e mapa com materiais fotografados. Serve para qualquer Reel sobre negócios locais.

1. `python3 baixa.py <pasta>` traz as texturas e objetos da Poly Haven. São **CC0, domínio público**: sem licença nem créditos. Pesam 170 MB, por isso não vão para o repositório.
2. `python3 tons.py <pasta>` aproxima as fotografias da paleta, sem apagar o desgaste.
3. Junta `reel.js` com o esbuild para `<pasta>/reel.min.js` (three 0.170).
4. `PH=<pasta> node reel.cjs 540 <saída> 1.2,2.7,4.2` gera provas; `PH=<pasta> node reel.cjs 1080 <saída> 30 0 660` gera os fotogramas.

Regras deste cenário:

- **Sempre para dentro.** Cada passagem é a câmara a entrar num objeto que contém a cena seguinte: o «O» da placa, a lojinha do mapa, a porta, o ecrã do telemóvel. Nunca um corte nem um fundido solto.
- A última passagem entra num ecrã que mostra o primeiro fotograma: o vídeo repete sem se notar.
- O zoom avança por proporção, não por distância; de outra forma parece travar ao chegar perto.
- Materiais escuros e pouco saturados, para o verde da marca ser a única cor forte. Um só verde por cena.
- Nada de preços nos ecrãs reais: tapam-se em `site(imagem, [[x, y, largura, altura]])`.
- O «b» da Funnel Display a meio da palavra perde o pé (`semPe`), senão lê-se um ponto.

### Texto animado (`videos/mes/`)

«Trabalhou o mês inteiro»: 12 cenas, 36 segundos, feito em Remotion, só com música e efeitos. É o molde para Reels de motion design. O Remotion é gratuito para uma pessoa ou empresas até três; a licença é dele.

1. `npm i --ignore-scripts`, `python3 fonte.py` (precisa de `fonttools`).
2. As duas cenas da loja em 3D saem de `videos/estore/mes3d.js`, para `public/3d/`: `mes3d.cjs` faz os fotogramas (`fecha` 0–60, `aberto` 0–70) e `mes3dsub.cjs` os quartos de fotograma dos trechos rápidos (11–40 e 0–30, passo .25). Depois, `python3 prepara.py`.
3. `python3 musica.py` compõe a música e os efeitos. Nada tem direitos de terceiros. O fim liga ao início também no som.
4. `node faz.mjs junta`. Provas: `node faz.mjs lista .4 <pasta> tabela.json 0 99`, em que a tabela é a lista de fotogramas a ver.
5. Final a 60 por segundo, com desfoque de movimento verdadeiro (`pip install opencv-python-headless`):
   - `node faz.mjs lista .2 m0 todos.json 0 1079` faz um passe pequeno do vídeo inteiro (`todos.json` é a lista de 0 a 1079).
   - `python3 mede.py m0 tab.json` decide quantas posições cada fotograma precisa. `tabm.json` é a mesma tabela com 0,5 somado a cada valor.
   - `lista 1 f tab.json …` e `lista 1 fm tabm.json …` geram as imagens: cerca de 8000, meia hora a uma hora. Divide-se em dois processos.
   - `node chaves.mjs tab.json tab-k.json` (e o mesmo com `tabm`) diz que imagem 3D usa cada posição. Sem isto, a placa ABERTO ficava com contorno duplo.
   - `python3 rasto.py f fm tab-n.json h <parte> 4`, as quatro partes ao mesmo tempo, junta tudo num rasto contínuo. Juntar só as posições deixava o texto repetido em degraus.
6. Exporta-se com ffmpeg a 60 por segundo, bt709, duas vezes: com `musica.wav` e só com `efeitos.wav`.

Antes do passe final, vê uma folha com todas as cenas a 320 de largura **e** o texto pequeno ao tamanho real. Um erro nas medidas das letras só se via aí: `Linha` tem de medir com o mesmo peso com que escreve.

Regras deste molde:

- **Cada fotograma depende só do seu número.** Sem relógio nem acaso; o 42 sai sempre igual.
- 120 batidas por minuto: 15 fotogramas (a 30 por segundo) por batida, 60 por compasso. `src/tempo.mjs` liga o tempo das cenas à música: para mudar o ritmo mexe-se ali, não nas cenas.
- As duas viragens caem no primeiro tempo de um compasso, depois de meio tempo de silêncio.
- O título enche a largura (`cabe`), cada letra sobe de trás de uma máscara com mola.
- **Um elemento passa de cena para cena**: o cartão «Porta aberta» abre-se e é a loja; o relógio enche-se de verde e é a placa ABERTO; o telemóvel é o mesmo em cinco cenas.
- 2.5D em tudo; 3D a sério só em um ou dois momentos.
- Um verde por cena. Quando aparece outro, o primeiro apaga-se.
- Se houver voz, `voz.py`, `voz2.py` e `som.py` fazem uma provisória (Piper, português de Portugal, gravações CC0). A final deve ser gravada por uma pessoa.

Para escolher planos novos e rever o vídeo no fim, usa também a skill `video-shotcraft`.

Os princípios de ritmo vêm da skill `motion-design` da LottieFiles (licença MIT, github.com/LottieFiles/motion-design-skill).

## Stories dos destaques

Pasta `stories/`. Os textos dos seis destaques estão em `stories/textos.md`; já desenhados: `stories/como-faco.cjs`, `stories/dicas.cjs` e `stories/contacto.cjs`.

- Usam a cena 3D dos trabalhos, com `alto:1920` nos dados: `cd trabalho && node caso.cjs ../stories/<nome>.cjs <pasta-de-saída>`.
- A linha verde 3D das capas atravessa todos os stories, e em cada um transforma-se no que o texto diz: balão, clipe, cabo do interruptor, seta.
- Fundos alternados, preto e claro. Uma ideia por story: título até duas linhas e apoio até duas linhas.
- O fio entra mesmo nas peças: tem tomada, argola ou furo, e os pontos calculam-se a partir da peça já rodada (`porta`, em `dicas.cjs`). Nunca passa só por trás nem tapa a peça principal.
- Texto entre os 270 px de cima e os 380 px de baixo.
- Nos títulos, evita palavras com «b» a meio («recebe»): o pé do «b» da Funnel Display lê-se como um ponto.
- O último pede uma ação e deixa espaço para o autocolante do Instagram (link ou pergunta), com a linha a apontar para lá. Nunca desenhes um autocolante falso.
- O destaque conta uma história com princípio e fim: em «Dicas», as três luzes começam apagadas e, no fim, a que falhou tem o cabo solto; em «Contacto», a linha é o fio de um telefone de latas entre o negócio e o Augusto.
- Peças em `pecas-estudio.js` (degraus, folha, caneta, interruptor, seta) e `pecas-testes.js` (luz, ficha, pesquisa com lente, punho, cronómetro, envelope) e `pecas-contacto.js` (lata, etiqueta).

## Peças soltas (estilo anterior)

Copia `modelo.html`, fica só com as secções de que precisas e exporta com `node .claude/skills/dantasdev-marca/exportar.cjs <ficheiro.html> <pasta-de-saída>`. Cada `<section class="p">` é uma imagem.

## Tamanhos

| Peça | Medida | Zona segura |
| --- | --- | --- |
| Carrossel fluido | 1080 × 1350 | 56 px dos lados |
| Post solto | 1080 × 1350 | 80 px em toda a volta |
| Story e capa de reel | 1080 × 1920 (`class="p s"`) | 270 px em cima, 380 px em baixo |
| Foto de perfil | 1080 × 1080 | corte em círculo |

## Cores

| Nome | Código | Uso |
| --- | --- | --- |
| preto | `#0b0f0d` | fundo escuro e texto escuro dos carrosséis |
| claro | `#e6ece9` | fundo claro dos carrosséis |
| cinza-texto | `#59665f` | texto riscado ou de apoio sobre claro |
| fundo | `#090b0a` | base das peças soltas, com as partículas verdes no topo |
| cartao | `#131614` | painéis |
| superficie | `#1e2421` | etiquetas, blocos de gráfico |
| linha | `#282f2b` | linhas finas, nunca texto |
| texto | `#f4f6f4` | títulos |
| texto-suave | `#aab5af` | apoio, nunca sobre verde |
| verde | `#00e660` | o destaque: uma ação, um dado ou a imagem inteira |
| verde-texto | `#08120d` | o único texto sobre verde. Nunca branco |

Kromacar `#7494a7`, Barbearia Of Brothers `#d18426`, MimiArt `#c8989d`: só nas peças desse projeto. Um projeto novo traz a cor da marca do cliente.

Vidro (`vidro`, `nt`, `tl`) só em painéis sobre o fundo escuro. Sem degradês coloridos, sem roxo. O logótipo antigo é roxo: não usar.

## Letra

- Isto vale para as peças soltas; os carrosséis seguem "Desenho", acima.
- **Funnel Display 600** para títulos e números. **Geist 400 e 600** para o resto. Estão em `src/assets/fonts/`.
- Título 98 a 136 px, até duas linhas, texto 46 px. Nada abaixo de 36 px, exceto dentro de capturas de sites.
- Ao centro, letras juntas, linhas apertadas. Maiúscula só no início da frase.
- As letras do repositório são versões reduzidas: não têm o carácter de seta. Desenha setas em SVG, como no modelo.

## iPhone

O bloco `<div class="ip">` é a moldura. Muda-se só o que vem depois da ilha (`il`).

- Ecrã escuro com conversa: `nav`, `pg` (pergunta), `rp` ou `pe` (resposta), `cd` (cartão).
- Site verdadeiro: `<div class="ip claro" style="--ec:<cor do topo do site>">` e uma captura com 820 px de largura.
- Ecrã bloqueado com notificações: `ip fecho`.
- Tamanho com `--z` (1 é 860 px de largura). O telemóvel sai pelo fundo da imagem.
- Um cartão verde que sai do telemóvel: `salta`, no máximo um por imagem.

## Voz

Primeira pessoa, português de Portugal, cliente tratado por você. Frases curtas e concretas, sem termos técnicos nem emojis nas imagens.

- Sim: "Procuraram por si. Apareceu outro." / "Fala sempre com quem faz."
- Não: "Eleve a sua presença digital" / "Soluções inovadoras à sua medida"

Só números e resultados que se possam provar. Gráficos sem dados reais levam "Gráfico ilustrativo". Os preços vêm de `src/data/planos.json`, sempre com "desde".

## Regras para tudo

- **Sem marca de água:** nem nome, nem site, nem foto, nem logótipo, nem contagem de páginas, nem "Deslize".
- O trabalho dos clientes só entra como prova real, com autorização e com o facto confirmado no dia. Sem autorização, diz "um site que fiz".
- Nunca prometer posições no Google. Nunca estrelas, avaliações ou resultados inventados.
- Exemplos inventados (nomes, preços, conversas) dizem-se na legenda. Não imites apps de outras marcas.
- A stack dele é Next.js, React e WordPress: código de outras linguagens não entra.
- Um carrossel reescrito substitui o antigo: não se publicam duas versões do mesmo tema.

## Antes de mostrar

- [ ] Lê-se em miniatura, com 360 px de largura
- [ ] Nada cortado, encostado ou por cima de caras e ecrãs
- [ ] As letras certas carregaram, não uma do sistema
- [ ] Nenhuma afirmação sem prova
- [ ] A tira lê-se como uma só imagem, sem cortes entre slides
- [ ] A capa é diferente das outras na grelha
- [ ] Lembrar o Augusto de pedir autorização ao cliente, se aparecer o trabalho dele
