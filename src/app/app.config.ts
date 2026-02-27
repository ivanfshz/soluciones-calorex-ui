import { ApplicationConfig, NgModule } from '@angular/core';
import { provideRouter, Route} from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { APP_BASE_HREF } from '@angular/common';


export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes), 
    provideHttpClient(), 
    provideClientHydration(), 
    provideAnimationsAsync(),
    { 
      provide: APP_BASE_HREF, 
      useValue: '/api/v1/' 
    }
  ]
};
