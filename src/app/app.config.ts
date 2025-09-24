import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, Routes } from '@angular/router';
//import { provideAnimations } from '@angular/platform-browser/animations';
import { Dashboard } from './pages/dashboard/dashboard';
import { Login } from './pages/login/login';
import { provideHttpClient } from '@angular/common/http';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },  
  { path: 'login', component: Login },
  { path: 'dashboard', component: Dashboard }
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    //provideAnimations()
    provideHttpClient()
  ]
};
