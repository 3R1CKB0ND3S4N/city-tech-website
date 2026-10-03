# Entrega Vercel — etapa posterior

A preparação não autoriza antecipar o deploy. Primeiro concluir GitHub/CI/QA. Depois abrir o login oficial no Brave e parar para a autenticação do usuário. Somente após novo “pode continuar”: verificar acesso, importar o repositório privado, escolher Next.js e branch main, configurar origem pública/GA4 apenas se os valores existirem, publicar na URL provisória e validar novamente.

Configuração esperada: raiz `.`, instalação `npm ci`, build `npm run build`, Node 22; nenhum diretório de saída customizado, domínio, DNS ou GitHub Pages. Git LFS contém apenas fontes: o build não depende dos binários Blender. Manter `ALLOW_INDEXING=false` em todos os ambientes. Previews permanecem noindex independentemente da flag. URL provisória não representa aprovação para indexação.

Após deploy: conferir quatro rotas, robots, sitemap, canonical/OG, favicon, vídeos, sequência, menus, CTAs, ausência de analytics sem ID, console e Lighthouse mobile/desktop. Registrar URL e resultados no relatório. Configuração de consentimento e propriedade GA4 precede a ativação real de analytics.
