/** Page addresses: /terms, /delivery-returns, /privacy and /legal-notice. */
export type LegalPageId = 'terms' | 'delivery-returns' | 'privacy' | 'legal-notice';

/** In the texts, {{name}} is replaced by a value of LegalPage.values (pages/legal). */
export interface LegalSection {
  title: string;
  text?: string[];
  list?: string[];
}

export interface LegalDocument {
  title: string;
  intro: string;
  sections: LegalSection[];
}

export type LegalTexts = Record<LegalPageId, LegalDocument>;
