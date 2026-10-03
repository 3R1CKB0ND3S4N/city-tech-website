# Entrega Vercel

Concluída em 2026-10-03 após autenticação do usuário e autorização de continuidade.

- URL pública provisória: https://city-tech-website.vercel.app
- Painel: https://vercel.com/city-hub1/city-tech-website
- Repositório privado: https://github.com/3R1CKB0ND3S4N/city-tech-website
- Produção: main, raiz ./, Next.js, Node 22, npm ci, npm run build.
- Commit de código validado: af525754f08e7cd5da8ad721e0e320f9daa64bc9.
- CI desse commit aprovada: https://github.com/3R1CKB0ND3S4N/city-tech-website/actions/runs/37132323958
- Primeiro deploy: 7NNEknxQfzung9ZHYjcrpzEY68XD. Redeploy com SITE_URL: 5w3BTFYo7uY7Fv3k76hzVB38WczE.

SITE_URL aponta para a origem pública em Production. ALLOW_INDEXING=false em Production e Preview. Canonical e sitemap conferidos na URL pública após recompilação. Robots Disallow / e header noindex,nofollow ativos. GA4 sem Measurement ID; sem scripts Google carregados.

339 rotas/assets responderam HTTP 200. Quatro rotas revisadas em desktop/mobile, menu, Escape, navegação mobile, comparação VFX e montagem da marca. Lighthouse público: performance 97 mobile / 100 desktop; acessibilidade e boas práticas 100 em ambos. Detalhes e limites no REPORT.md.

Deploys individuais continuam com a proteção padrão da Vercel; a URL de produção acima é pública. Nenhuma proteção foi desativada. Não houve domínio customizado, DNS, backend ou nova conta Google. Os arquivos Blender em LFS são fontes e não são necessários ao build. Alterações em main disparam novos deploys.
