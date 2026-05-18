# 🚀 Junior's SEO Plugin for Next.js - Mapa de Desenvolvimento

Este documento serve como o guia oficial e roteiro (roadmap) para a transformação do sistema de SEO desenvolvido para a Odonto Vieira em um plugin universal para Next.js.

## ✅ O que já foi feito (Built so far)

1.  **Motor de Compilação (SEO Engine):**
    *   Lógica robusta que transforma uma interface visual em JSON-LD (Schema.org) válido.
    *   Suporte a múltiplos schemas por página.
    *   Cálculo de Score SEO (0-100) baseado em metadados reais.

2.  **Componentes Visuais:**
    *   `SchemaBuilder.tsx`: Construtor visual de Dados Estruturados com modos "Automático" e "Texto Bruto".
    *   Interfaces dinâmicas para FAQ, Artigos, Procedimentos e Perfis.

3.  **Definições de Tipo (Typescript):**
    *   Interfaces completas (`SeoData`, `SchemaConfig`, `PageSeoConfig`) para garantir segurança de código.

4.  **Estrutura de Plugin:**
    *   Pasta independente com repositório Git próprio.
    *   Arquivo principal de exportação (`index.ts`).

---

## 🛠 Como utilizar (Modo Atual)

Atualmente, para integrar este código em um novo site Next.js:

1.  **Copie a pasta** `juniors-seo-plugin` para a raiz do seu novo projeto.
2.  **Importe os componentes** no seu painel administrativo:
    ```tsx
    import { SchemaBuilder, calculateSeoScore } from './juniors-seo-plugin';
    ```
3.  **Utilize o motor** no seu `layout.tsx` ou `page.tsx` para gerar os scripts:
    ```tsx
    import { compileSchemas } from './juniors-seo-plugin';
    const jsonLd = compileSchemas(meusSchemasDoBanco);
    ```

---

## 🗺 O que falta fazer (Roadmap / Próximos Passos)

### 1. Camada de Dados (O Próximo Passo Crucial)
*   **Banco de Dados:** Atualmente os dados moram em um arquivo JSON. O plugin precisa de conectores para **Supabase, MongoDB ou PostgreSQL** para funcionar na Vercel.
*   **CRUD Automático:** Criar funções prontas como `saveSEO(data)` e `getSEO(url)` que o plugin já gerencia.

### 2. Pacote NPM (Portabilidade)
*   **Build Process:** Configurar o `tsup` ou `microbundle` para compilar o código antes de publicar no NPM.
*   **Dependências:** Reduzir ao máximo as dependências externas para o plugin ser leve.

### 3. Integração "Plug & Play"
*   **SEO Provider:** Criar um Context Provider (`<JuniorsSEOProvider>`) que injeta automaticamente todos os scripts (GTM, Meta Tags, Schemas) no site do cliente sem ele precisar escrever código manual.
*   **Dashboard Unificado:** Criar um componente de página inteira que o desenvolvedor apenas importa:
    ```tsx
    import { SEODashboard } from 'juniors-seo-plugin/admin';
    export default SEODashboard; // Gera o painel inteiro automaticamente
    ```

### 4. Recursos Inteligentes
*   **Sitemap Generator:** Gerar o arquivo `sitemap.xml` automaticamente baseado nas páginas editadas.
*   **AI Auto-Fill:** Conectar com a API da OpenAI para gerar Títulos e Descrições automaticamente analisando o texto da página do cliente.
*   **Broken Link Checker:** Automatizar o scanner de 404 para rodar via CRON Job.

---

## 📝 Notas de Versão (v1.0.0-alpha)
- **Status:** Funcional em ambiente de desenvolvimento local.
- **Autor:** Junior
- **Licença:** MIT
