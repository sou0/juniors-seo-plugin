export interface SchemaConfig {
  id: string;
  mode: 'auto' | 'custom';
  type: string;
  rawJson?: string;
  fields: Record<string, any>;
}

export interface Error404Log {
  url: string;
  referer?: string;
  timestamp: number;
  count: number;
}

export interface PageSeoConfig {
  title?: string;
  description?: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  noindex?: boolean;
  nofollow?: boolean;
  schemas?: SchemaConfig[];
}

export interface SeoData {
  global: {
    titleTemplate: string;
    defaultTitle: string;
    description: string;
    keywords: string;
    ogImage?: string;
    twitterHandle?: string;
    noindex?: boolean;
    nofollow?: boolean;
    schemas?: SchemaConfig[];
  };
  scripts: {
    gtmId: string;
    customHead: string;
    customBody: string;
  };
  pages: {
    [key: string]: PageSeoConfig;
  };
  redirects?: {
    source: string;
    destination: string;
    permanent: boolean;
  }[];
  logs404?: Error404Log[];
}
