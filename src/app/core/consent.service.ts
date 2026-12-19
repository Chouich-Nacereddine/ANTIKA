import { Injectable, signal } from '@angular/core';

export type ConsentChoice = 'accepted' | 'refused';

const KEY = 'antika_consent';
/** The CNDP (deliberation D-939-2025) allows a cookie choice to be kept for six months at most. */
const MAX_AGE_MS = 180 * 24 * 60 * 60 * 1000;

/** The visitor's choice about advertising cookies. Nothing is loaded before they accept. */
@Injectable({ providedIn: 'root' })
export class ConsentService {
  readonly choice = signal<ConsentChoice | null>(this.restore());
  /** The banner shows until a choice is made, and again when the visitor wants to change it. */
  readonly bannerOpen = signal(this.choice() === null);

  choose(choice: ConsentChoice): void {
    this.choice.set(choice);
    this.bannerOpen.set(false);
    try { localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now() })); } catch { /* ignore */ }
  }

  reopen(): void {
    this.bannerOpen.set(true);
  }

  private restore(): ConsentChoice | null {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null');
      const fresh = saved && Date.now() - saved.at < MAX_AGE_MS;
      return fresh && (saved.choice === 'accepted' || saved.choice === 'refused') ? saved.choice : null;
    } catch { return null; }
  }
}
