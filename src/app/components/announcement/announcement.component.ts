import { Component, OnDestroy, afterNextRender, inject, signal } from '@angular/core';
import { SITE_CONFIG } from '../../config/site.config';
import { I18n } from '../../core/i18n.service';

@Component({
  selector: 'app-announcement',
  templateUrl: './announcement.component.html',
})
export class Announcement implements OnDestroy {
  i18n = inject(I18n);
  keys = SITE_CONFIG.announcements;
  index = signal(0);
  private timer?: ReturnType<typeof setInterval>;

  constructor() {
    afterNextRender(() => {
      if (this.keys.length > 1) this.timer = setInterval(() => this.go(1), 5000);
    });
  }
  ngOnDestroy(): void {
    clearInterval(this.timer);
  }
  go(step: number): void {
    const n = this.keys.length;
    this.index.update((i) => (i + step + n) % n);
  }
}
