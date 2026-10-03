# Política de assets

Git normal: código, configuração, documentação atual, logo oficial, imagens otimizadas, sete MP4 e sequências WebP usadas em runtime. As sequências desktop/mobile totalizam 3.300.962 / 832.172 bytes; 200 / 101 frames, 960×800 / 640×534. Elas são necessárias ao scrubbing aprovado.

LFS, somente dois arquivos: `assets/source/masters/city-tech-master.blend` (5.587.357 bytes) e `city-tech-brand-assembly.blend` (6.419.456 bytes). São cópias dos arquivos vigentes da Batch 04, não versões rejeitadas. O primeiro mantém geometria/material; o segundo mantém a animação montada. A frente aberta e o recorte traseiro foram preservados. A reconstrução interpreta a prancha fornecida; não se afirma equivalência fotográfica ou aprovação estética nova.

Fora do Git, preservados localmente: `.local-archive/pre-production-snapshot.tar.gz`, antigos `assets/source/blender`, `blender`, fontes/frames intermediários de produto/cinética, relatórios históricos e ferramentas `.tools`. O snapshot antecede a edição deste lote e inclui código, assets, documentos e scripts. Dependências/builds são regeneráveis e não fazem parte dele. Nada foi apagado de Projeto-Hub1.

## Exportação opcional

O site roda e compila sem Blender, Python, FFmpeg ou arquivos LFS baixados. Para trabalho artístico, instale Git LFS e execute `git lfs pull --include='assets/source/masters/*.blend'`. Abra os masters no Blender; utilize uma cópia de trabalho e preserve os originais.

Renderize os frames da animação em `assets/generated/brand-frames`, com nomes 0001.png a 0200.png. Para recompor a íris animada ao final, os passes `final-body.png` e `final-iris.png` devem ter o mesmo enquadramento. Instale Pillow e imageio-ffmpeg em ambiente Python próprio; execute `python scripts/export_brand_v3.py`. `BRAND_FRAMES_DIR` aceita outro diretório. O exportador gera WebP responsivo, poster, passes finais e MP4; revise visualmente antes de substituir os exports versionados. A obtenção/separação dos passes requer o fluxo artístico Blender, não é parte do build web.

Produto e cinética: `node scripts/create-original-media.mjs` requer sharp e FFmpeg no PATH (ou `FFMPEG_PATH`). O script contém os desenhos SVG, regenera intermediários ignorados em `assets/source/refinement` e entrega dois filmes independentes. Fontes de render podem variar por máquina; revise a tipografia ao reexportar.

Os clipes stock não são propriedade autoral da City Tech. A interface os identifica como referência visual/demonstração conceitual. Consulte `docs/MEDIA-LICENSES.md`.
