---
name: video-shotcraft
description: Biblioteca de 124 receitas de planos para vídeos em Remotion (câmara, transições, tipografia, entrada de ecrãs, interação, dados, fechos), com acerto à batida e lista de verificação final. Usar ao planear ou rever um Reel ou vídeo de um site ou de um trabalho real da dantasdev, ou quando se peça um plano ou efeito pelo nome. Funciona em conjunto com a skill dantasdev-marca, que manda sempre.
---

# video-shotcraft, ligada à marca dantasdev

Esta pasta só liga à biblioteca original, de [Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) (licença Apache 2.0). Não se copia para aqui porque pesa 96 MB.

## Ir buscar

Usa sempre esta versão: foi a que se leu e verificou em 24/12/2026. Uma mais nova tem de ser lida primeiro.

```bash
D=<pasta temporária>/video-shotcraft; V=ab34074c46f78e9bce3ea8455203d5c684f136eb
git init -q "$D" && git -C "$D" fetch -q --depth 1 https://github.com/Vincentwei1021/video-shotcraft "$V" && git -C "$D" checkout -q FETCH_HEAD && git -C "$D" rev-parse HEAD
```

O resultado tem de ser igual a `V`. Os textos estão em chinês; os nomes dos planos estão em inglês.

## O que ler

| Para | Ficheiro |
|---|---|
| Escolher um plano | `references/shots/<categoria>/<nome>.md`; o código exato está na secção «参考实现», que aponta para `demos/` |
| Ver os planos em movimento | https://vincentwei1021.github.io/video-shotcraft/ (para mostrar ao Augusto) |
| Cortes na batida de uma música já feita | `references/music-beat-sync.md` |
| Regras aprendidas com correções reais | `references/aesthetic-rules.md` |
| Rever o vídeo antes de entregar | `references/final-review.md` |

## O que vale sempre

- **A marca manda.** Cores, letras, regras e tom são os da `dantasdev-marca`. Da receita só se aproveita o movimento, o tempo e a curva.
- Não se usa o modelo Ink Press nem as perguntas de escolha de modo: o processo é o das etapas com aprovação do Augusto.
- O nosso formato é vertical, 1080 × 1920. As receitas são para ecrã deitado: recompõe-se, não se corta.
- **Sem áudio de lá.** Os sons incluídos são da Mixkit e os outros vêm do Freesound, com licenças próprias. Usa-se `dantasdev-marca/videos/mes/musica.py` ou material CC0.
- Não se corre `publish/` (envia vídeos para um serviço externo), `jianying-export/` nem o `npm install` do `workbench/`.

## Da lista final, o que mais conta para um Reel

1. O que se quer que fique na memória pára pelo menos 1 segundo; o fecho também.
2. Em 1080 de largura, frases com 56 px ou mais e texto de apoio com 32 px ou mais, medidos na imagem final.
3. Abanão ou golpe no ecrã inteiro: três no máximo. O resto da batida mexe só em objetos.
4. Uma técnica de movimento é protagonista uma vez por vídeo.
5. Texto desfocado em 3D: o problema é o tamanho a que foi desenhado, não a câmara.
6. Som a menos de três fotogramas do movimento, medido no ficheiro final.
7. **Entregam-se duas versões**: com música, e só com efeitos para juntar uma música no Instagram.
