import { DOCUMENT, PlatformLocation } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Lang, SITE_CONFIG } from '../config/site.config';
import { L10n } from '../models/catalog.model';

const STORAGE_KEY = 'saffra_lang';

@Injectable({ providedIn: 'root' })
export class I18n {
  private http = inject(HttpClient);
  private location = inject(PlatformLocation);
  private doc = inject(DOCUMENT);

  readonly languages = SITE_CONFIG.languages;
  readonly lang = signal<Lang>(this.initialLang());
  readonly dir = computed(() => this.languages.find((l) => l.code === this.lang())?.dir ?? 'ltr');
  private dict = signal<Record<string, unknown>>({});

  /** The address decides (/fr/…). Without one, use the last choice of the visitor. */
  private initialLang(): Lang {
    const fromAddress = this.location.pathname.split('/')[1];
    const known = SITE_CONFIG.languages.find((l) => l.code === fromAddress);
    if (known) return known.code;
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Lang | null;
      if (saved && SITE_CONFIG.languages.some((l) => l.code === saved)) return saved;
    } catch { /* storage unavailable */ }
    return SITE_CONFIG.defaultLang;
  }

  /** Called once at startup (see app.config.ts). */
  async init(): Promise<void> {
    await this.load(this.lang());
  }

  /** Called by the router when a page of this language opens. */
  async use(code: Lang): Promise<true> {
    if (code !== this.lang()) {
      await this.load(code);
      this.lang.set(code);
    }
    try { localStorage.setItem(STORAGE_KEY, code); } catch { /* ignore */ }
    return true;
  }

  private async load(code: Lang): Promise<void> {
    const data = await firstValueFrom(this.http.get<Record<string, unknown>>(`/i18n/${code}.json`));
    this.dict.set(data);
    this.applyDocument(code);
  }

  private applyDocument(code: Lang = this.lang()): void {
    const dir = this.languages.find((l) => l.code === code)?.dir ?? 'ltr';
    const el = this.doc.documentElement;
    el.lang = code;
    el.dir = dir;
  }

  /** Translate a dotted key, e.g. t('home.heroTitle'). Reads a signal, so templates update on language change. */
  t(key: string, params?: Record<string, string | number>): string {
    let cur: unknown = this.dict();
    for (const part of key.split('.')) {
      if (cur && typeof cur === 'object' && part in (cur as object)) {
        cur = (cur as Record<string, unknown>)[part];
      } else {
        return key; // missing key → show the key so it is easy to spot
      }
    }
    let out = typeof cur === 'string' ? cur : key;
    if (params) for (const [k, v] of Object.entries(params)) out = out.replace(`{{${k}}}`, String(v));
    return out;
  }

  /** Pick the current language from a localised object (products data). */
  tr(value: L10n): string {
    return value[this.lang()] ?? value[SITE_CONFIG.defaultLang];
  }

  /** e.g. "19 décembre 2026". */
  date(iso: string): string {
    const locale = { fr: 'fr-MA', en: 'en-GB', ar: 'ar-MA' }[this.lang()];
    return new Date(iso).toLocaleDateString(locale, { dateStyle: 'long', timeZone: 'UTC' });
  }

  money(amount: number): string {
    const { symbol, position } = SITE_CONFIG.currency;
    const n = amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return position === 'before' ? `${symbol} ${n}` : `${n} ${symbol}`;
  }
}
