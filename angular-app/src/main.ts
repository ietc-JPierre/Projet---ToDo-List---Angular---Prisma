import '@angular/compiler';
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config'; // Contient tes providers (routing, etc.)
import { AppComponent } from './app/app'; // Ton composant principal

// C'est ici que le moteur Angular démarre
bootstrapApplication(AppComponent, appConfig).catch((err) => 
  console.error('Erreur lors du démarrage d\'Angular :', err)
);