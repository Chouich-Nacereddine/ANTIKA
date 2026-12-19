import { ApplicationConfig, inject, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideRouter, withInMemoryScrolling, withRouterConfig, withViewTransitions } from '@angular/router';
import { onPageChange } from './core/page-transition';
import { routes } from './app.routes';
import { CatalogService } from './core/catalog.service';
import { LocalStoreRepository } from './core/data/local-store.repository';
import { StoreRepository } from './core/data/store.repository';
import { I18n } from './core/i18n.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withEventReplay()),
    provideRouter(
      routes,
      withInMemoryScrolling({ scrollPositionRestoration: 'top', anchorScrolling: 'enabled' }),
      // Lets a menu link scroll to its section again when the page is already open.
      withRouterConfig({ onSameUrlNavigation: 'reload' }),
      withViewTransitions({ skipInitialTransition: true, onViewTransitionCreated: onPageChange }),
    ),
    provideHttpClient(withFetch()),
    // V2: replace LocalStoreRepository with the Supabase or Firebase version.
    { provide: StoreRepository, useClass: LocalStoreRepository },
    provideAppInitializer(() => inject(I18n).init()),
    provideAppInitializer(() => inject(CatalogService).load()),
  ],
};
