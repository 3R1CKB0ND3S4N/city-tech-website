# Preparação de produção — 03/10/2026

## Repositório

A cópia ativa estava na pasta de trabalho City Tech Website, sem Git próprio: herdava um Git da pasta pessoal, branch master, sem remotes e sem arquivos City Tech rastreados. GitHub Desktop também mostrava Projeto-Hub1; esse repositório não foi alterado, reescrito ou enviado. Não se atribui a ele uma medição de histórico não realizada. O valor relatado de 360 MB não foi tratado como medição confirmada.

Foi criado um Git independente na própria raiz do website, branch main, sem importar histórico. Antes das mudanças foi preservado um snapshot local completo dos fontes/exports/documentos. A pasta anterior ocupava aproximadamente 1,3 GB incluindo dependências, builds e ferramentas. A seleção limpa contém aproximadamente 25,74 MB em Git normal + 12,01 MB de masters LFS. Caches e arquivos de recuperação continuam em disco; isso é redução do conteúdo versionado, não alegação de liberação equivalente de espaço local.

GitHub privado: https://github.com/3R1CKB0ND3S4N/city-tech-website. Publicação do commit e CI são verificadas separadamente ao final deste lote.

LFS validado por listagem e inspeção do pointer no índice: somente dois .blend em assets/source/masters. Nenhum .blend1, .DS_Store, node_modules, build ou render intermediário está no índice. Sequências WebP de runtime foram preservadas (4,13 MB).

## Segurança e qualidade

Auditoria por padrões dos arquivos candidatos: nenhuma credencial detectada; nenhum arquivo de ambiente privado encontrado na raiz. Não foram lidos cookies, tokens, senhas, Keychain ou dados de outras contas. Auditoria não é prova matemática de ausência de segredos. Não há indicação observada de credencial City Tech previamente commitada que exija rotação.

npm audit e instalação limpa: zero vulnerabilidades conhecidas no momento da consulta. Versões efetivamente resolvidas: Next.js 15.5.26, React 19.3.0, Three.js 0.180.0. Nenhuma atualização ampla/forçada realizada. Node original 20.17; instalação limpa e build final também validados no runtime Node 24.19. Projeto recomenda Node 22.14+ ou 24.

Build de produção, TypeScript e dois testes de políticas passaram. 339 rotas/assets responderam HTTP 200. CI definida para push main/PR, com npm ci, testes, typecheck, build e verificação HTTP; não há lint fictício. Sonda PerformanceProbe fica fora da árvore de produção. Componente 3D antigo sem consumidores foi arquivado.

## Performance

Lighthouse 12.8.2, navegador Chromium/Brave headless isolado, Next em produção local, mesmas configurações antes/depois, mobile com simulação padrão. Medições pontuais (uma execução por perfil em cada versão), não percentis de campo.

| Perfil | Performance | LCP | CLS | TBT | Transferência inicial | Pedidos |
|---|---:|---:|---:|---:|---:|---:|
| Mobile antes | 93 | 3.060 ms | 0,0207 | 16 ms | 386.801 bytes | 29 |
| Mobile depois | 98 | 2.335 ms | 0 | 14 ms | 332.150 bytes | 22 |
| Desktop antes | 100 | 585 ms | 0,0043 | 0 ms | 386.801 bytes | 29 |
| Desktop depois | 100 | 551 ms | 0 | 0 ms | 332.150 bytes | 22 |

Redução observada de cerca de 14% na transferência inicial. Título continua animado por deslocamento, sem ficar transparente aguardando JS. Manrope preservada com subset latino e preload via next/font/local. Oito imagens cinéticas recebem lazy loading. Nenhum MP4 ou frame da montagem foi solicitado no carregamento inicial, antes ou depois. Three/R3F continuam dinâmicos, fora do carregamento inicial; cinética desktop e luminária usam frameloop demand, DPR máximo 1,5. Mobile mantém interpretação leve. Cache da montagem: 20 desktop / 12 mobile, quatro solicitações simultâneas; carregamento suspenso com aba oculta.

LCP/CLS atingiram as metas nesta amostra. INP real não foi medido: TBT é indicador de laboratório, não substituto de INP. GPU, energia, memória gráfica e aparelhos físicos não foram medidos. Experiências completas após rolagem ainda exigem bytes/decodificação; pós-deploy deve repetir a análise sob rede/CDN reais. Relatórios brutos permanecem locais em docs/production.

## SEO, analytics e conteúdo

Identidade/contatos centralizados. E-mail público e WhatsApp preservados. Metadata por rota, favicon oficial, OG estático, sitemap e robots implementados; canonical deriva da origem configurada. Nenhum domínio final inventado. Em build local sem SITE_URL, Next pode indicar localhost para a imagem social: é comportamento local, e a origem real deve ser conferida no deploy. Preview e *.vercel.app têm noindex em metadata e header, mesmo com flag de indexação ligada. Robots é restritivo. A nota SEO de laboratório é reduzida intencionalmente pelo bloqueio à indexação.

GA4 preparado, sem Measurement ID configurado; sem carregamento Google no estado padrão. Eventos de contatos, pilares e serviços usam nomes fixos, sem conteúdo digitado. Enhanced Measurement precisa ficar desativado na propriedade antes da ativação para evitar captura automática/duplicação. Não há nova conta Google, domínio, e-mail corporativo ou backend.

## Próxima etapa

Concluir verificação remota/CI, abrir Vercel por último e parar na autenticação. Deploy, URL provisória e auditoria pós-deploy dependem de novo “pode continuar” após essa pausa. Domínio, páginas institucionais adicionais e rebranding permanecem fora do escopo.
