import { Component, inject } from '@angular/core';
import { I18n } from '../../core/i18n.service';
import { Reveal } from '../../core/reveal.directive';

/** The three materials. Texts: story.<key>Title and story.<key>Text in public/i18n. */
@Component({
  selector: 'app-craft',
  imports: [Reveal],
  template: `
    <section class="section">
      <div class="container">
        <h2 class="section__title" appReveal>{{ i18n.t('story.craftTitle') }}</h2>
        <ul class="craft">
          @for (c of crafts; track c.key) {
            <li appReveal>
              <img [src]="c.image" alt="" loading="lazy" width="800" height="600" />
              <h3>{{ i18n.t('story.' + c.key + 'Title') }}</h3>
              <p>{{ i18n.t('story.' + c.key + 'Text') }}</p>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Craft {
  i18n = inject(I18n);
  crafts = [
    { key: 'copper', image: '/img/story/copper.webp' },
    { key: 'silver', image: '/img/story/silver.webp' },
    { key: 'leather', image: '/img/story/leather.webp' },
  ];
}
