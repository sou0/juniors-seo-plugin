import { SchemaConfig } from "../types";

export function compileSchemas(schemas?: SchemaConfig[]): string {
  if (!schemas || schemas.length === 0) return '';

  const compiled = schemas.map(schema => {
    if (schema.mode === 'custom') {
      try {
        return JSON.parse(schema.rawJson || '{}');
      } catch {
        return {};
      }
    }

    const { type, fields } = schema;
    const base: Record<string, any> = {
      "@context": "https://schema.org",
      "@type": type
    };

    // Mapping fields based on type
    if (['Organization', 'Corporation', 'LocalBusiness', 'Dentist', 'MedicalClinic'].includes(type)) {
      if (fields.name) base.name = fields.name;
      if (fields.url) base.url = fields.url;
      if (fields.image) base.logo = fields.image;
      if (fields.telephone) base.telephone = fields.telephone;
    }

    if (type === 'FAQPage') {
      base.mainEntity = (fields.faqs || []).map((f: any) => ({
        "@type": "Question",
        "name": f.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.answer
        }
      }));
    }

    if (['Article', 'BlogPosting'].includes(type)) {
      base.headline = fields.headline;
      base.description = fields.description;
      base.image = fields.image;
      base.author = { "@type": "Person", "name": fields.author };
    }

    if (type === 'ProfilePage') {
      base.mainEntity = {
        "@type": "Person",
        "name": fields.name,
        "jobTitle": fields.jobTitle,
        "image": fields.image
      };
    }

    if (['WebPage', 'AboutPage', 'ContactPage', 'MedicalProcedure', 'MedicalSpecialty'].includes(type)) {
      base.name = fields.name;
      base.description = fields.description;
    }

    return base;
  }).filter(s => Object.keys(s).length > 0);

  if (compiled.length === 0) return '';
  return JSON.stringify(compiled.length === 1 ? compiled[0] : compiled);
}

export function calculateSeoScore(pagePath: string, data: any) {
  if (!data) return 0;
  const pageData = data.pages[pagePath] || {};
  let score = 0;

  if (pageData.title && pageData.title.length > 5) score += 30;
  else if (data.global.defaultTitle) score += 15;

  if (pageData.description && pageData.description.length > 20) score += 40;
  else if (data.global.description) score += 20;

  if (pageData.keywords && pageData.keywords.length > 3) score += 15;
  else if (data.global.keywords) score += 5;

  if (pageData.ogImage || pageData.ogTitle) score += 15;

  return Math.min(score, 100);
}
