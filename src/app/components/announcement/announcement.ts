import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { SITE_CONFIG } from '../../config/site.config';
import { I18n } from '../../core/i18n.service';

@Component({
  selector: 'app-announcement',
  template: `
    @if (keys.length) {
      <div class="announcement">
        <button type="button" class="announcement__nav" (click)="go(-1)" [attr.aria-label]="'‹'">‹</button>
        <p class="announcement__item">{{ i18n.t(keys[index()]) }}</p>
        <button type="button" class="announcement__nav" (click)="go(1)" [attr.aria-label]="'›'">›</button>
      </div>
    }
  `,
})
export class Announcement implements OnInit, OnDestroy {
  i18n = inject(I18n);
  keys = SITE_CONFIG.announcements;
  index = signal(0);
  private timer?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    if (this.keys.length > 1) this.timer = setInterval(() => this.go(1), 5000);
  }
  ngOnDestroy(): void {
    clearInterval(this.timer);
  }
  go(step: number): void {
    const n = this.keys.length;
    this.index.update((i) => (i + step + n) % n);
  }
}
