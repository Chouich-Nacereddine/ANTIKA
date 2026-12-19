import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BrandVideo } from '../../components/brand-video/brand-video.component';
import { Craft } from '../../components/craft/craft.component';
import { I18n } from '../../core/i18n.service';
import { LinksService } from '../../core/links.service';

@Component({
  selector: 'app-about',
  imports: [RouterLink, BrandVideo, Craft],
  templateUrl: './about.component.html',
})
export class About {
  i18n = inject(I18n);
  links = inject(LinksService);
}
