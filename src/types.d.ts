import '@docusaurus/module-type-aliases';

declare module '@docusaurus/plugin-content-docs' {
  export interface FrontMatter {
    readonly readingTime?: string;
    readonly wordCount?: number;
  }
}