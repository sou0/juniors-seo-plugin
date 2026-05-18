# 🗺️ Mapa de Desenvolvimento: Junior's SEO Plugin for Next.js

Este documento serve como guia técnico e roteiro para a evolução deste plugin.

## 🚀 O que já foi feito (Built so far)

1.  **Motor de SEO (`src/lib/seo-engine.ts`):**
    *   Compilador universal que transforma configurações visuais em JSON-LD (Schema.org).
    *   Sistema de cálculo de **Score SEO (0-100)** baseado em metadados.
    *   Lógica para suportar **múltiplos schemas** na mesma página.

2.  **Interface Visual (`src/components/SchemaBuilder.tsx`):**
    *   Componente React pronto para uso em qualquer painel administrativo.
    *   Campos dinâmicos para FAQ, Artigos, Perfis, Negócios e mais.
    *   Modo de edição "Visual" vs "Texto Bruto (Avançado)".

3.  **Arquitetura Base:**
    *   Repositório Git isolado (`juniors-seo-plugin/`).
    *   Tipagem completa com TypeScript (`src/types/`).
    *   Configuração inicial de pacote (`package.json`).

---

## 🛠️ Como utilizar hoje

1.  **Instalação Local:**
    No projeto alvo: `npm install /caminho/para/juniors-seo-plugin`
2.  **No Layout/Páginas:**
    Importe `compileSchemas` para injetar os dados no HTML.
3.  **No Painel Admin:**
    Importe o `SchemaBuilder` para dar ao usuário final uma interface de edição.

---

## 🏗️ O que falta fazer (Roadmap)

### 1. Independência de Banco de Dados
*   **Problema:** Atualmente depende de salvar arquivos JSON (não funciona na Vercel).
*   **Solução:** Criar adaptadores para **Supabase, MongoDB e PostgreSQL**.

### 2. Painel Administrativo "Plug & Play"
*   Transformar a página de admin inteira em um único componente importável.
*   Ex: `import { JuniorSEODashboard } from 'juniors-seo-plugin/admin'`.

### 3. Middleware de SEO Automatizado
*   Criar um middleware pronto que o usuário apenas importa para gerenciar Redirects 301/302 e Monitoramento de 404 sem código manual.

### 4. Inteligência Artificial
*   Integrar com a API do GPT-4 para sugerir Títulos e Descrições otimizados com base no conteúdo da página.

### 5. Publicação NPM
*   Configurar o processo de build (`tsup` ou `vite`) para gerar os arquivos finais e publicar no registro oficial do NPM.

---

## 📝 Notas Finais
O plugin nasceu do projeto **Odonto Vieira**, mas foi refatorado para ser **universal**. Qualquer site em Next.js agora pode ter um SEO de nível profissional usando esta base.
