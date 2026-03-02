
export interface PromptData {
  blogTitle: string;
  websiteDomain: string;
  primaryKeyword: string;
  secondaryKeywords: string;
  seoMetaTags: string;
  metaDescription: string;
  internalLinks: string;
  externalLinks: string;
}

export enum FieldType {
  TEXT = 'TEXT',
  TEXTAREA = 'TEXTAREA'
}
