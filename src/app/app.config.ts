import { provideHttpClient, withFetch } from '@angular/common/http';
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Zoneless: CD only runs when signals / async pipes / markForCheck fire.
    provideZonelessChangeDetection(),
    // Fetch backend reuses <link rel=preload as="fetch"> for dashboard.json.
    provideHttpClient(withFetch()),
    // No view transitions on first paint — cheaper TBT/LCP for dashboards.
    provideRouter(routes, withComponentInputBinding()),
  ],
};
