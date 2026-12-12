import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SITE_CONFIG } from '../../config/site.config';
import { I18n } from '../../core/i18n.service';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  template: `
    <main class="site-main">
      <div class="container container--narrow">
        <h1 class="page-title">{{ i18n.t('contact.title') }}</h1>
        <p>{{ i18n.t('contact.intro') }}</p>

        <ul class="contact-info">
          <li><strong>{{ i18n.t('contact.email_label') }}:</strong> {{ info.email }}</li>
          <li><strong>{{ i18n.t('contact.phone_label') }}:</strong> <span dir="ltr">{{ info.phone }}</span></li>
          <li><strong>{{ i18n.t('contact.address_label') }}:</strong> {{ info.address[i18n.lang()] }}</li>
        </ul>

        <form class="form" (ngSubmit)="send()">
          <label>{{ i18n.t('contact.name') }}<input name="name" [(ngModel)]="name" required /></label>
          <label>{{ i18n.t('contact.email') }}<input name="email" type="email" [(ngModel)]="email" required /></label>
          <label>{{ i18n.t('contact.message') }}<textarea name="message" rows="5" [(ngModel)]="message" required></textarea></label>
          <button type="submit" class="button button--dark">{{ i18n.t('contact.send') }}</button>
          @if (sent()) { <p class="ok">{{ i18n.t('contact.sent') }}</p> }
        </form>
      </div>
    </main>
  `,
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
