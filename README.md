# City Tech Website

Website City Tech: Digital, AI & Automation e Audiovisual. Next.js 15, React 19, TypeScript, GSAP/ScrollTrigger e Three.js/R3F em experiências sob demanda. As demonstrações são conceituais, sem clientes ou resultados inventados.

## Requisitos e execução

Node.js 22.14+ ou 24 LTS e npm. O arquivo `.nvmrc` indica Node 22. Git LFS é necessário apenas para editar os masters Blender, não para executar o site.

```sh
npm ci
npm run dev
```

Abra http://127.0.0.1:3000. A raiz do repositório é a raiz do website.

```sh
npm test
npm run typecheck
npm run build
npm start
```

`dev` usa `.next-dev`; produção usa `.next`. Não execute os dois servidores na mesma porta. Para testar produção separadamente: `npm start -- --port 3001`; depois `BASE_URL=http://127.0.0.1:3001 npm run check:assets`.

Os testes reais verificam política de indexação, configuração de contatos e dados permitidos nos eventos. O verificador HTTP cobre as quatro rotas e todos os arquivos públicos. Não há lint configurado nem alegação de cobertura completa. CI executa instalação limpa, testes, TypeScript, build e verificação HTTP em Linux; falhas interrompem o workflow.

## Organização

- `src/app`: Home, Digital, AI & Automation, Audiovisual; estilos e metadados.
- `src/config/site.ts`: identidade pública, contato e assets oficiais.
- `src/config/seo.ts`: URL, canonical e política de indexação.
- `src/lib/services.ts`: 16 serviços; conteúdo e famílias de demonstração.
- `src/components/experiences`: Living Iris, ideia, Universe, cinética e mídia.
- `src/components/services`: demonstrações e luminária 3D.
- `public`: assets finais consumidos pelo navegador.
- `assets/source/masters`: dois masters Blender em LFS.
- `scripts`: verificação HTTP e exportadores opcionais.
- `tests`: testes de políticas de produção.
- `docs/production`: decisões, auditoria e processo de entrega.

## Assets e Git LFS

O histórico experimental anterior não é importado. `.blend1`, renders intermediários, caches, ferramentas locais e arquivos Finder não entram no Git. Os 200 frames desktop e 101 mobile em WebP **são runtime**, não lixo de render. Eles permanecem em Git normal e somam cerca de 4,1 MB.

```sh
git lfs install
git lfs pull --include='assets/source/masters/*.blend'
```

Os arquivos `city-tech-master.blend` e `city-tech-brand-assembly.blend` preservam a geometria e a montagem editáveis. Blender não é exigido para instalar ou fazer build. CI não baixa LFS. Política e instruções de exportação: [ASSETS](docs/production/ASSETS.md). Proveniência e licenças: [MEDIA-LICENSES](docs/MEDIA-LICENSES.md).

## Desempenho e acessibilidade

Hero e navegação chegam antes das experiências pesadas. A mesma fonte Manrope é local, variável, com subset latino e preload. Three.js/R3F são chunks dinâmicos; a cinética desktop só monta perto da seção, mobile usa a representação leve. Canvas renderiza sob demanda, DPR até 1,5. Vídeos usam `preload=none` e ativação por proximidade, pausando fora da seção/aba.

A montagem carrega vizinhos do frame atual, com até quatro pedidos simultâneos e cache de 20 imagens desktop/12 mobile. O núcleo final gira separado do corpo; geometrias e experiências aprovadas são preservadas. Reduced motion oferece estados estáticos compreensíveis. Menus/controles funcionam por teclado, com Escape e foco visível.

`?qa=1` habilita somente em desenvolvimento uma sonda local. Ela é excluída da árvore de produção, não usa rede nem mede GPU. Relatório de produção: [REPORT](docs/production/REPORT.md).

## Configuração pública e SEO

Copie `.env.example` para `.env.local` apenas se precisar configurar valores. Nunca versione credenciais.

| Variável | Uso |
| --- | --- |
| `SITE_URL` | Origem HTTPS do site; sem caminho, query ou credenciais. Sem valor, Vercel pode fornecer `VERCEL_URL`. |
| `ALLOW_INDEXING` | `false` por padrão. Preview e origens `*.vercel.app` continuam noindex mesmo com `true`. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | ID público GA4, formato `G-...`. Vazio desativa carregamento e eventos. |

Canonical, OpenGraph e sitemap derivam da origem configurada. Sem origem, o sitemap fica vazio e não se inventa domínio. Provisórios usam meta robots e `X-Robots-Tag: noindex, nofollow`, além de robots.txt restritivo. Noindex não é autenticação nem controle de acesso. Favicon deriva da logo oficial; `/opengraph-image` gera uma imagem estática 1200×630 da identidade atual.

## GA4

Integração preparada; nenhum ID foi inventado. Ativa em produção configurada, nunca em desenvolvimento ou preview Vercel. Eventos: `page_view`, `whatsapp_click`, `email_click`, `explore_digital`, `explore_ai`, `explore_audiovisual`, `service_interaction` (apenas identificador fixo de serviço).

Não enviamos textos de formulário, nomes, telefones, e-mails digitados, query strings, hashes nem referrer. Navegação não espera analytics. Antes de habilitar uma propriedade real, desative **Enhanced Measurement** no stream GA4 (especialmente formulário, links externos, busca e mudanças do histórico) para evitar captura automática e pageviews duplicados. Avalie consentimento/aviso de privacidade antes da ativação pública. A integração não substitui essa decisão. Google Signals e personalização de anúncios ficam desativados.

## Entrega

Publicado em **https://city-tech-website.vercel.app** na equipe City Hub, conectado ao repositório privado `3R1CKB0ND3S4N/city-tech-website`, branch `main`. Pushes em main disparam deploy automático. Next.js padrão, Node 22, instalação `npm ci`, build `npm run build`, raiz `./`, sem static export.

`SITE_URL=https://city-tech-website.vercel.app` configurado em Production; `ALLOW_INDEXING=false` em Production e Preview. GA4 sem ID. Nenhum domínio customizado ou DNS alterado. [DEPLOYMENT](docs/production/DEPLOYMENT.md) registra a entrega e [REPORT](docs/production/REPORT.md) os testes públicos.
