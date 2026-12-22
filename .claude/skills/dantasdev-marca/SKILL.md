---
name: dantasdev-marca
description: Marca dantasdev (Augusto Dantas, web designer em Leiria). Usar sempre que se criem ou alterem posts, carrosséis, stories, anúncios ou outras imagens para o Instagram e redes sociais, ou quando se peça algo "na minha marca" ou "no meu estilo". Traz cores, letras, tom de voz, regras, um modelo HTML e o exportador de PNG.
---

# Marca dantasdev

Fundo quase preto, letra grande, um só toque de verde e o trabalho dos clientes a dar a cor.

## Fazer um post

1. Se houver uma imagem de referência, tira dela só a estrutura: composição, escala da letra, ritmo. Nunca as fotos, os textos ou o logótipo.
2. Escolhe a ideia de cada imagem antes de desenhar. Uma ideia por imagem.
3. Copia `modelo.html` com outro nome dentro desta pasta e troca o conteúdo. Cada `<section class="p">` é uma imagem. Noutra pasta, corrige os caminhos relativos.
4. Exporta: `node .claude/skills/dantasdev-marca/exportar.cjs <ficheiro.html> <pasta-de-saída>`. Avisa se algum texto sair da imagem ou se faltar um ficheiro.
5. Abre cada PNG e revê com a lista no fim. Só depois mostra.

Entrega os PNG numerados, um zip e uma legenda pronta a colar. Não guardes as peças no git, a não ser que o Augusto peça.

## Tamanhos

| Peça | Medida | Zona segura |
| --- | --- | --- |
| Post e carrossel | 1080 × 1350 | 80 px em toda a volta |
| Story e capa de reel | 1080 × 1920 (`class="p s"`) | 270 px em cima, 380 px em baixo |
| Foto de perfil | 1080 × 1080 | corte em círculo |

## Cores

| Nome | Código | Uso |
| --- | --- | --- |
| fundo | `#090b0a` | base de quase tudo, com as partículas verdes no topo |
| cartao | `#131614` | painéis |
| superficie | `#1e2421` | etiquetas, blocos de gráfico |
| linha | `#282f2b` | linhas finas, nunca texto |
| texto | `#f4f6f4` | títulos |
| texto-suave | `#aab5af` | apoio, nunca sobre verde |
| verde | `#00e660` | o destaque: uma ação, um dado ou a imagem inteira |
| verde-texto | `#08120d` | o único texto sobre verde. Nunca branco |

Kromacar `#7494a7`, Barbearia Of Brothers `#d18426`, MimiArt `#c8989d`: só nas peças desse projeto. Um projeto novo traz a cor da marca do cliente.

Sem degradês decorativos, sem brilhos, sem roxo. O logótipo antigo é roxo: não usar.

## Letra

- **Funnel Display 600** para títulos e números. **Geist 400 e 600** para o resto. Estão em `src/assets/fonts/`.
- Abertura 128 a 172 px, título 96 a 116 px, texto 44 px. Nada abaixo de 36 px.
- À esquerda, letras juntas, linhas apertadas. Maiúscula só no início da frase.
- As letras do repositório são versões reduzidas: não têm o carácter de seta. Desenha setas em SVG, como no modelo.

## Voz

Primeira pessoa, português de Portugal, cliente tratado por você. Frases curtas e concretas, sem termos técnicos nem emojis nas imagens.

- Sim: "Procuraram por si. Apareceu outro." / "Fala sempre com quem faz."
- Não: "Eleve a sua presença digital" / "Soluções inovadoras à sua medida"

Só números e resultados que se possam provar. Gráficos sem dados reais levam "Gráfico ilustrativo". Os preços vêm de `src/data/planos.json`, sempre com "desde".

## Regras de composição

- **Sem marca de água:** nem nome, nem foto, nem logótipo, nem contagem de páginas. `dantasdev.pt` só na última imagem, como contacto.
- A primeira imagem prende: uma situação que o cliente reconhece, não uma definição.
- Cada imagem do carrossel tem uma forma diferente: pesquisa, gráfico, trabalho real, lista. Nunca só texto em todas.
- O conteúdo ocupa pelo menos três quartos da altura. Espaço vazio só se for intencional.
- A última imagem é um convite simples, em fundo verde. No máximo um fundo verde por carrossel.
- Trabalho real em telemóveis (`public/img/*-1280.webp`) e fotos verdadeiras. Nada de imagens de banco.

## Antes de mostrar

- [ ] Lê-se em miniatura, com 360 px de largura
- [ ] Nada cortado, encostado ou por cima de caras e ecrãs
- [ ] As letras certas carregaram, não uma do sistema
- [ ] Nenhuma afirmação sem prova
- [ ] Lembrar o Augusto de pedir autorização ao cliente, se aparecer o trabalho dele
