import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SITE_CONFIG } from '../../config/site.config';
import { I18n } from '../../core/i18n.service';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.component.html',
})
export class Contact {
  i18n = inject(I18n);
  info = SITE_CONFIG.contact;
  name = '';
  email = '';
  message = '';
  sent = signal(false);

  send(): void {
    const body = `${this.message}\n\n${this.name} <${this.email}>`;
    window.location.href = `mailto:${this.info.email}?subject=${encodeURIComponent(this.name)}&body=${encodeURIComponent(body)}`;
    this.sent.set(true);
  }
}
