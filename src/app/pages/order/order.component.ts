import { isPlatformBrowser } from '@angular/common';
import { Component, PLATFORM_ID, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../../core/i18n.service';
import { LinksService } from '../../core/links.service';
import { OrderService } from '../../core/order.service';

@Component({
  selector: 'app-order',
  imports: [RouterLink],
  templateUrl: './order.component.html',
})
export class OrderPage {
  i18n = inject(I18n);
  links = inject(LinksService);
  /** The generated page stays empty: the cart and the order only exist in the browser. */
  ready = isPlatformBrowser(inject(PLATFORM_ID));
  orders = inject(OrderService);

  confirmSent(): void {
    this.orders.complete();
    window.scrollTo({ top: 0 });
  }
}
