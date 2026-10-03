# Mídias e proveniência — V1.1

Verificação e download: 28/09/2026. Todos os arquivos são servidos localmente; o site não depende de hotlinks.

| Arquivo                                              | Origem                                                                                                                                                                  | Licença / uso                                                                |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `public/brand/Logo 2d.jpg`                           | Arquivo oficial fornecido pelo usuário                                                                                                                                  | Original preservado; enquadramento CSS e núcleo isolado em SVG               |
| `public/brand/logo definida.png`                     | Prancha oficial fornecida pelo usuário                                                                                                                                  | Master preservado; referência da reconstrução Blender                        |
| `public/media/audiovisual/precision.mp4` e `.jpg`    | [Industrial machine cutting — Mixkit 2250](https://mixkit.co/free-stock-video/industrial-machine-cutting-2250/)                                                         | Mixkit Stock Video Free License; a página identifica uso comercial e pessoal |
| `public/media/audiovisual/architecture.mp4` e `.jpg` | [Complex industrial construction made with metal beams — Mixkit 40723](https://mixkit.co/free-stock-video/complex-industrial-construction-made-with-metal-beams-40723/) | Mixkit Stock Video Free License; a página identifica uso comercial e pessoal |
| `public/media/brand/`                                | Reconstrução local e render Blender baseado no master                                                                                                                   | Estudo da marca; não é um asset 3D original recebido do usuário              |
| `public/media/reel/concept-reel.mp4`                 | Composição local, 18 s, sem áudio                                                                                                                                       | Tipografia, interface e rede próprias + 4 s de Mixkit 2250 + render da marca |

[Licença Mixkit Stock Video Free](https://mixkit.co/license/#videoFree). URLs de download, data e origem estão em `media-sources.json`. HTML das duas páginas consultadas está arquivado em `precision-source.html` e `architecture-source.html`. Conteúdo stock é identificado como referência/estudo conceitual; não representa trabalho entregue pela City Tech. Não redistribuir os clipes como biblioteca stock independente.

Manrope Variable: pacote `@fontsource-variable/manrope`, fonte hospedada localmente; licença OFL incluída no pacote. Reel renderizado com Helvetica disponível no computador; entrega é vídeo rasterizado, sem redistribuição do arquivo de fonte.

Nenhum gerador de imagem foi usado para redesenhar a marca. Originais pessoais não foram alterados ou movidos.

## Adições da Batch 03 — 29/09/2026

- `public/media/audiovisual/advertising.mp4` / `.jpg`: [Elegant man in suit checks the time on his luxurious watch — Mixkit 28888](https://mixkit.co/free-stock-video/elegant-man-in-suit-checks-the-time-on-his-luxurious-28888/). Página identifica licença Stock Video Free, uso comercial e pessoal. Destinado exclusivamente ao preview Publicidade.
- `public/media/audiovisual/brand-story.mp4` / `.jpg`: [Ceramic artist working in the workshop — Mixkit 1971](https://mixkit.co/free-stock-video/ceramic-artist-working-in-the-workshop-1971/). Mesma licença Free. Destinado ao preview Conteúdo de Marca.
- `public/media/kinetic/frame-1.webp` a `frame-8.webp`: frames temporais derivados localmente do clipe Mixkit 2250, para a escultura procedural. Não são trabalhos de clientes.
- `public/brand/city-hub-original.png`: cópia intacta de `Logo com fundo.png` fornecida no acervo local do usuário; referência de origem do Play.

URLs exatas dos arquivos e HTML das páginas em `media-sources-batch03.json`, `advertising-source.html` e `brand-story-source.html`. Os quatro previews principais usam quatro arquivos diferentes.

## Refinamento consolidado — 02/10/2026

Os destinos anteriores foram revisados. A máquina Mixkit 2250 aparece exclusivamente em VFX. Frames cinéticos antigos foram arquivados fora de `public`. Produto e escultura cinética usam composições originais locais, exportadas por `scripts/create-original-media.mjs`; os arquivos editáveis estão em `assets/source/refinement/`. Consulte `refinement/ASSETS.md` e `refinement/asset-manifest.json` para a relação atual completa.

## Estado de produção — 03/10/2026

Os caminhos históricos acima descrevem versões antigas preservadas no acervo local. Os arquivos publicados atualmente são: quatro clipes stock `public/media/audiovisual/{architecture,advertising,brand-story,precision}.mp4`, dois filmes originais `public/media/{product,kinetic-original}/film.mp4` e a montagem `public/media/brand-v3/assembly.mp4` (export de apoio). Frames cinéticos atuais são originais, sem reutilização da máquina. Masters ativos em `assets/source/masters/`, com LFS. Documentos e capturas de origem antigos não são necessários ao runtime e permanecem no arquivo local; os links oficiais de licença/proveniência acima são preservados.
