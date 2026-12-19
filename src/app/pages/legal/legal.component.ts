import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Lang, SITE_CONFIG } from '../../config/site.config';
import { I18n } from '../../core/i18n.service';
import { LinksService } from '../../core/links.service';
import { LEGAL_AR } from '../../data/legal/ar';
import { LEGAL_EN } from '../../data/legal/en';
import { LEGAL_FR } from '../../data/legal/fr';
import { LegalPageId, LegalTexts } from '../../models/legal.model';

const TEXTS: Record<Lang, LegalTexts> = { fr: LEGAL_FR, en: LEGAL_EN, ar: LEGAL_AR };

interface TextPart {
  text: string;
  kind: 'text' | 'value' | 'missing';
}

/** One page for the four legal texts. A detail that is empty in SITE_CONFIG.legal shows as "to complete". */
@Component({
  selector: 'app-legal',
  imports: [NgTemplateOutlet, RouterLink],
  templateUrl: './legal.component.html',
})
export class LegalPage {
  i18n = inject(I18n);
  links = inject(LinksService);
  private data = toSignal(inject(ActivatedRoute).data);

  pages: LegalPageId[] = ['terms', 'delivery-returns', 'privacy', 'legal-notice'];
  page = computed(() => this.data()?.['page'] as LegalPageId);
  updated = SITE_CONFIG.legal.updated;

  private values = computed<Record<string, string>>(() => {
    const { legal, contact, shipping, brand } = SITE_CONFIG;
    return {
      brand: brand.name,
      company: legal.company,
      form: legal.form,
      capital: legal.capital,
      street: legal.address,
      rc: legal.rc,
      ice: legal.ice,
      taxId: legal.taxId,
      cndp: legal.cndp,
      host: legal.host,
      email: contact.email,
      phone: contact.phone,
      delay: shipping.delay[this.i18n.lang()],
      shipping: shipping.cost ? this.i18n.money(shipping.cost) : this.i18n.t('legal.freeDelivery'),
    };
  });

  document = computed(() => {
    const doc = TEXTS[this.i18n.lang()][this.page()];
    return {
      title: doc.title,
      intro: this.parts(doc.intro),
      sections: doc.sections.map((s) => ({
        title: s.title,
        text: (s.text ?? []).map((t) => this.parts(t)),
        list: (s.list ?? []).map((t) => this.parts(t)),
      })),
    };
  });

  linkTitle(id: LegalPageId): string {
    return TEXTS[this.i18n.lang()][id].title;
  }

  /** Phone numbers and references must read left to right inside Arabic text. */
  isArabic(text: string): boolean {
    return /[\u0600-\u06FF]/.test(text);
  }

  /** "ICE : {{ice}}" becomes [text, value], so missing values can be highlighted. */
  private parts(source: string): TextPart[] {
    return source
      .split(/(\{\{\w+\}\})/)
      .filter(Boolean)
      .map((piece) => {
        const key = piece.match(/^\{\{(\w+)\}\}$/)?.[1];
        if (!key) return { text: piece, kind: 'text' };
        const value = this.values()[key];
        return value
          ? { text: value, kind: 'value' }
          : { text: this.i18n.t('legal.missing'), kind: 'missing' };
      });
  }
}
